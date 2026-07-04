import axios, {
  AxiosInstance,
  InternalAxiosRequestConfig,
  AxiosError,
  Method,
} from "axios"
import { HttpClientConfig, RefreshTokenResponse, RequestOptions } from "./types"

type QueuedRequest = {
  resolve: (value: unknown) => void
  reject: (reason?: unknown) => void
  config: InternalAxiosRequestConfig
}

type RequestConfigWithAuth = InternalAxiosRequestConfig & {
  skipAuth?: boolean
  _retry?: boolean
}

export class HttpClient {
  private instance: AxiosInstance
  private isRefreshing = false
  private failedQueue: QueuedRequest[] = []

  constructor(private config: HttpClientConfig) {
    this.instance = axios.create({
      baseURL: config.baseURL,
      timeout: config.timeout || 10000,
      headers: {
        "Content-Type": "application/json",
        ...config.headers,
      },
    })

    this.setupInterceptors()
  }

  private setupInterceptors() {
    // Request interceptor
    this.instance.interceptors.request.use(
      async (requestConfig: InternalAxiosRequestConfig) => {
        const config = requestConfig as RequestConfigWithAuth

        // Add deviceId to headers if skipAuth is false or undefined
        if (!config.skipAuth) {
          // Get deviceId from the config function
          const deviceId = this.config.getDeviceId
            ? await this.config.getDeviceId()
            : null

          if (deviceId) {
            requestConfig.headers["x-device-id"] = deviceId
          }

          // Add access token
          const token = this.config.getAccessToken
            ? await this.config.getAccessToken()
            : null

          if (token) {
            requestConfig.headers.Authorization = `Bearer ${token}`
          }
        }

        return requestConfig
      },
      (error) => Promise.reject(error)
    )

    // Response interceptor
    this.instance.interceptors.response.use(
      (response) => response,
      async (error: AxiosError) => {
        const originalRequest = error.config as
          | RequestConfigWithAuth
          | undefined

        if (
          !originalRequest ||
          error.response?.status !== 401 ||
          originalRequest._retry
        ) {
          return Promise.reject(error)
        }

        if (this.isRefreshing) {
          return new Promise((resolve, reject) => {
            this.failedQueue.push({
              resolve,
              reject,
              config: originalRequest,
            })
          })
        }

        originalRequest._retry = true
        this.isRefreshing = true

        try {
          const newToken = await this.refreshToken()

          if (newToken) {
            this.processQueue(null, newToken)

            if (originalRequest.headers) {
              originalRequest.headers.Authorization = `Bearer ${newToken}`
            }

            return this.instance(originalRequest)
          }
        } catch (refreshError) {
          this.processQueue(refreshError, null)

          if (this.config.onRefreshError) {
            this.config.onRefreshError(refreshError)
          } else {
            this.config.onUnauthorized?.()
          }

          return Promise.reject(refreshError)
        } finally {
          this.isRefreshing = false
        }

        return Promise.reject(error)
      }
    )
  }

  private resolveRefreshUrl(refreshEndpoint: string): string {
    return new URL(refreshEndpoint, this.config.baseURL).toString()
  }

  private async refreshToken(): Promise<string | null> {
    const refreshToken = this.config.getRefreshToken
      ? await this.config.getRefreshToken()
      : null

    if (!refreshToken) {
      throw new Error("No refresh token available")
    }

    const refreshEndpoint = this.config.refreshEndpoint || "/auth/refresh"

    // Get deviceId for refresh request
    const deviceId = this.config.getDeviceId
      ? await this.config.getDeviceId()
      : null

    const response = await axios.post<RefreshTokenResponse>(
      this.resolveRefreshUrl(refreshEndpoint),
      {
        refreshToken,
        ...(deviceId && { deviceId }), // Send deviceId in body if needed
      },
      {
        headers: {
          "Content-Type": "application/json",
          ...(deviceId && { "x-device-id": deviceId }), // Or send as header
        },
      }
    )

    const { accessToken, refreshToken: rotatedRefreshToken } = response.data

    await this.config.setAccessToken?.(accessToken)

    if (rotatedRefreshToken) {
      await this.config.setRefreshToken?.(rotatedRefreshToken)
    }

    this.config.onRefreshSuccess?.(accessToken)
    return accessToken
  }

  private processQueue(error: unknown, token: string | null) {
    this.failedQueue.forEach((pending) => {
      if (error) {
        pending.reject(error)
        return
      }

      if (token && pending.config.headers) {
        pending.config.headers.Authorization = `Bearer ${token}`
        pending.resolve(this.instance(pending.config))
      }
    })

    this.failedQueue = []
  }

  async request<T = unknown>(
    method: Method,
    url: string,
    data?: unknown,
    options?: RequestOptions
  ): Promise<T> {
    const config = {
      method,
      url,
      data,
      params: options?.params,
      headers: options?.headers,
      skipAuth: options?.skipAuth,
    } as RequestConfigWithAuth

    const response = await this.instance.request<T>(config)
    return response.data
  }

  async get<T = unknown>(url: string, options?: RequestOptions): Promise<T> {
    return this.request("GET", url, undefined, options)
  }

  async post<T = unknown>(
    url: string,
    data?: unknown,
    options?: RequestOptions
  ): Promise<T> {
    return this.request("POST", url, data, options)
  }

  async put<T = unknown>(
    url: string,
    data?: unknown,
    options?: RequestOptions
  ): Promise<T> {
    return this.request("PUT", url, data, options)
  }

  async patch<T = unknown>(
    url: string,
    data?: unknown,
    options?: RequestOptions
  ): Promise<T> {
    return this.request("PATCH", url, data, options)
  }

  async delete<T = unknown>(url: string, options?: RequestOptions): Promise<T> {
    return this.request("DELETE", url, undefined, options)
  }

  getInstance(): AxiosInstance {
    return this.instance
  }
}

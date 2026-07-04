export interface HttpClientConfig {
  baseURL: string
  timeout?: number
  headers?: Record<string, string>
  getAccessToken?: () => Promise<string | null> | string | null
  getRefreshToken?: () => Promise<string | null> | string | null
  setAccessToken?: (token: string) => Promise<void> | void
  setRefreshToken?: (token: string) => Promise<void> | void
  getDeviceId?: () => Promise<string | null> | string | null
  setDeviceId?: (deviceId: string) => Promise<void> | void
  refreshEndpoint?: string
  onUnauthorized?: () => void
  onRefreshSuccess?: (token: string) => void
  onRefreshError?: (error: unknown) => void
}

export interface RefreshTokenResponse {
  accessToken: string
  refreshToken?: string
}

export interface RequestOptions {
  params?: Record<string, any>
  headers?: Record<string, string>
  skipAuth?: boolean
}

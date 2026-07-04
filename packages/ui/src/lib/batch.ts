type BatchComponentType<T extends Record<string, any>> = keyof T extends string
  ? {
      [K in Capitalize<keyof T>]: T[K]
    }
  : never

/**
 *
 * @param object
 * @returns Readonly<BatchComponentType<typeof object>>
 */
export const batch = <T extends BatchComponentType<T>>(
  object: T
): Readonly<BatchComponentType<T>> => {
  return Object.freeze(object)
}

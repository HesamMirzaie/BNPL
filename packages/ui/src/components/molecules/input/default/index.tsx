import { ComponentProps, ReactNode, useId } from "react"
import { Input as PrimitiveInput } from "../../../ui/input.tsx"
import { Label as PrimitiveLabel } from "../../../ui/label.tsx"
import { cn } from "../../../../lib/utils.ts"
import { Typography } from "../../../atoms/index.ts"

export interface InputProps extends ComponentProps<typeof PrimitiveInput> {
  label?: string
  error?: any
  hasErrorSpace?: boolean
  prefixIcon?: ReactNode
  postfixIcon?: ReactNode
}

export const InputDefault = ({
  error,
  hasErrorSpace = true,
  type = "text",
  prefixIcon,
  postfixIcon,
  className,
  disabled,
  ...props
}: InputProps) => {
  const id = useId()

  return (
    <div className="flex w-full max-w-xs flex-col gap-y-2">
      <PrimitiveLabel className="text-gray-1" htmlFor={id}>
        {props.label}
      </PrimitiveLabel>

      <div
        className={cn(
          "relative flex items-center rounded-2xl border border-gray-2 bg-white-1",
          error && "border-error"
        )}
      >
        {prefixIcon && (
          <div className="pointer-events-none flex items-center pl-3 text-gray-4">
            {prefixIcon}
          </div>
        )}

        <PrimitiveInput
          id={id}
          type={type}
          placeholder={props.placeholder}
          aria-invalid={!!error}
          disabled={disabled}
          className={cn(
            "h-12 w-full min-w-0 rounded-2xl border-0 bg-transparent p-0 text-base shadow-none ring-0 transition-none outline-none",
            "file:hidden file:border-0 file:bg-transparent file:text-sm file:font-medium",
            "placeholder:text-gray-3 focus-visible:border-0 focus-visible:ring-0 focus-visible:ring-offset-0",
            "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
            "aria-invalid:border-0 aria-invalid:ring-0",
            "flex-1 outline-none",
            prefixIcon ? "pl-2" : "pl-3",
            postfixIcon ? "pr-2" : "pr-3",
            className
          )}
          {...props}
        />

        {postfixIcon && (
          <div className="pointer-events-none flex items-center pr-3 text-gray-4">
            {postfixIcon}
          </div>
        )}
      </div>

      <div className={cn("min-h-5", !hasErrorSpace && "h-0 min-h-0")}>
        {error && (
          <Typography variant="xs-regular" className="text-error">
            {typeof error === "string" ? error : "This field is required"}
          </Typography>
        )}
      </div>
    </div>
  )
}

import * as React from "react"
import { cn } from "../../../lib/utils"
import { Checkbox as PrimitiveCheckbox } from "../../ui/checkbox"
import { Typography } from "../../atoms/typography"
import type { TypographyVariant } from "../../atoms/typography"

interface CheckboxProps extends React.ComponentProps<typeof PrimitiveCheckbox> {
  label: string
  description?: string
  labelVariant?: TypographyVariant
  descriptionVariant?: TypographyVariant
}

function Checkbox({
  label,
  description,
  labelVariant = "m-bold",
  descriptionVariant = "s-regular",
  className,
  id,
  ...props
}: CheckboxProps) {
  const checkboxId = id ?? React.useId()
  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <div className="flex items-center gap-2">
        <PrimitiveCheckbox
          className="data-[checked]:text-secondary-foreground dark:data-[checked]:text-secondary-foreground cursor-pointer border-gray-2 bg-white data-[checked]:bg-secondary dark:data-[checked]:bg-secondary"
          id={checkboxId}
          {...props}
        />
        <Typography
          className="text-black-1"
          variant={labelVariant}
          as="label"
          htmlFor={checkboxId}
        >
          {label}
        </Typography>
      </div>
      {description && (
        <Typography variant={descriptionVariant} className="pl-7 text-gray-2">
          {description}
        </Typography>
      )}
    </div>
  )
}

export { Checkbox }
export type { CheckboxProps }

import { createElement, forwardRef, type SVGAttributes } from "react"
import { iconNodes, type IconName } from "./icon-nodes.generated.ts"

export type { IconName }

export interface IconProps extends Omit<
  SVGAttributes<SVGSVGElement>,
  "children"
> {
  name: IconName
  size?: number | string
  color?: string
  strokeWidth?: number | string
}

const defaultAttrs = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  fill: "none",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
}

export const Icon = forwardRef<SVGSVGElement, IconProps>(
  (
    { name, size = 24, color = "currentColor", strokeWidth = 2, ...rest },
    ref
  ) => {
    const nodes = iconNodes[name]

    if (!nodes) {
      console.warn(`[my-icon-pack] Unknown icon name: "${name}"`)
      return null
    }

    return createElement(
      "svg",
      {
        ...defaultAttrs,
        width: size,
        height: size,
        stroke: color,
        strokeWidth,
        ref,
        ...rest,
      },
      ...nodes.map(([tag, attrs], i) =>
        createElement(tag, { key: i, ...attrs })
      )
    )
  }
)

Icon.displayName = "Icon"

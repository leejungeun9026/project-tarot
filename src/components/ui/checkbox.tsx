import * as React from "react"
import * as CheckboxPrimitive from "@radix-ui/react-checkbox"
import { CheckIcon, Minus } from "lucide-react"

import { cn } from "@/lib/utils"

function Checkbox({
  className,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root>) {

  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer border-input dark:bg-input/30 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground dark:data-[state=checked]:bg-primary data-[state=checked]:border-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive size-4.5 shrink-0 rounded-[4px] border shadow-xs transition-shadow outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 group",
        className
      )}
      {...props}
    >
      <div className="grid place-content-center text-current transition-none">
        {/* 🔹 unchecked일 때만 보이는 회색 체크 */}
        <CheckIcon
          className="
            size-3.5 text-gray-200
            group-data-[state=unchecked]:block
            group-data-[state=checked]:hidden
            group-data-[state=indeterminate]:hidden
          "
        />
        <CheckboxPrimitive.Indicator
          data-slot="checkbox-indicator"
          className="grid place-content-center text-current transition-none"
        >
          <CheckIcon className="size-3.5 hidden group-data-[state=checked]:block" />
          <Minus className="size-2 hidden group-data-[state=indeterminate]:block" />
        </CheckboxPrimitive.Indicator>
      </div>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }

import { Popover as PopoverHUI, PopoverPanel } from "@headlessui/react";
import { PopoverType } from "@/ui/shared/Popover/popover.type";
import PopoverButton from "./popover.button";
import { cn } from "@/app/utils/cn";

const Popover = ({
  button,
  panelClassName,
  popoverClassName,
  onClick,
  children,
}: PopoverType) => {
  return (
    <PopoverHUI className={cn("relative h-full w-fit", popoverClassName)}>
      <PopoverButton as={PopoverButton} className="w-full h-full" onClick={onClick}>
        {button}
      </PopoverButton>

      <PopoverPanel
        className={cn(
          "absolute border-gray-300 rounded-lg z-40",
          panelClassName
        )}
        style={{
          boxShadow: "0px 12px 16px -4px rgba(16, 24, 40, 0.08), 0px 4px 6px -2px rgba(16, 24, 40, 0.03)"
        }}
      >
        {({ close }) => (
          <>
            {typeof children === "function" ? children({ close }) : children}
          </>
        )}
      </PopoverPanel>
    </PopoverHUI>
  );
};

Popover.Button = PopoverButton;
export default Popover;

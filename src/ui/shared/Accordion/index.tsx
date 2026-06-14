import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
  Transition,
} from "@headlessui/react";
import { useEffect, useRef } from "react";
import type { AccordionType } from "./accordion.type";
import { cn } from "@/app/utils/cn";

const Accordion = ({
  accordionButton,
  defaultOpen,
  setClose,
  overflow = false,
  className,
  buttonClassName,
  panelClassName,
  children,
}: AccordionType) => {
  const closeRef = useRef<(() => void) | null>(null);
  const openRef = useRef<boolean>(false);
  const prevSetCloseRef = useRef<boolean>(false);

  useEffect(() => {
    if (setClose && !prevSetCloseRef.current && openRef.current && closeRef.current) {
      closeRef.current();
    }
    prevSetCloseRef.current = setClose || false;
  }, [setClose]);

  return (
    <Disclosure defaultOpen={defaultOpen}>
      {({ open, close }) => {
        closeRef.current = close;
        openRef.current = open;
        return (
          <div>
            <DisclosureButton
              className={cn('w-full text-inherit', buttonClassName)}
            >
              {accordionButton(open)}
            </DisclosureButton>
            <div className={cn(overflow ? "overflow-visible mb-5" : "overflow-auto mb-5 p-6", className)}>
              <Transition
                enter="transition transition-all duration-300 ease-in !overflow-hidden"
                enterFrom="transform max-h-0"
                enterTo="transform max-h-[2000px]"
                leave="transition transition-all duration-200 ease-out !overflow-hidden"
                leaveFrom="transform max-h-[2000px]"
                leaveTo="transform max-h-0"
              >
                <DisclosurePanel className={panelClassName}>
                  {children}
                </DisclosurePanel>
              </Transition>
            </div >
          </div>
        );
      }}
    </Disclosure >
  );
};

export default Accordion;

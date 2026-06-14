import { DrawerType } from "./drawer.type";
import { DrawerPositionEnum } from "@/data/enum/drawer_positions.enum";
import ChevronRightSVG from "@svg/drawer-chevron-right.svg?react";
import { cn } from "@/app/utils/cn";
import { DrawerVM } from "./drawer.vm";

function Drawer({
  active,
  setActive,
  children,
  className,
  position = DrawerPositionEnum.RIGHT,
  arrow = true,
}: DrawerType) {
  const { handlePosition } = DrawerVM({ active, position });

  return (
    <div className="fixed z-50 w-full top-0">
      {active && (
        <div
          onClick={() => setActive(false)}
          className={cn(
            "bg-[#102A563D] backdrop-blur-sm animate-fade transition duration-700 ease-in-out bg-opacity-60 fixed z-20 w-full h-screen top-0 left-0 right-0 cursor-pointer",
            className
          )}
        ></div>
      )}
      <div
        className={cn("z-50 fixed duration-700 ease-in-out", handlePosition())}
      >
        {arrow && (
          <div
            onClick={() => setActive(false)}
            className={cn(
              "top-1/2 flex justify-center items-center size-14 p-4 bg-white rounded-full z-40 cursor-pointer text-gray-800 absolute",
              position === DrawerPositionEnum.RIGHT
                ? "-left-[80px]"
                : "-right-[80px]"
            )}
          >
            {active ? (
              <div>
                <ChevronRightSVG />
              </div>
            ) : (
              <div className="rotate-180">
                <ChevronRightSVG />
              </div>
            )}
          </div>
        )}
        {children}
      </div>
    </div>
  );
}

export default Drawer;

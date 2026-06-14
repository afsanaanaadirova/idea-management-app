import { DrawerPositionEnum } from "@/data/enum/drawer_positions.enum";
import { DrawerVMType } from "./drawer.type";

export const DrawerVM = ({ active, position }: DrawerVMType) => {
    const handlePosition = () => {
        const renderPosition = {
            [DrawerPositionEnum.RIGHT]: `${active ? "right-0" : "-right-full"}`,
            [DrawerPositionEnum.LEFT]: `${active ? "left-0" : "-left-full"}`,
        };
        return renderPosition[position as DrawerPositionEnum];
    };

    return { handlePosition };
};

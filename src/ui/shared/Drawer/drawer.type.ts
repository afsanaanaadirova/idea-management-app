import { ReactNode } from "react";

export type DrawerType = {
    active: boolean;
    setActive: (type: boolean) => void;
    children: ReactNode;
    position?: string;
    arrow?: boolean;
    className?: string
}

export type DrawerVMType = Pick<DrawerType, 'active' | 'position'>
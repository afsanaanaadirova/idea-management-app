import { ActorTypeEnum } from "@/data/enum/actor_type.enum";

export type SidebarItem = {
    label: string;
    icon?: React.ReactNode;
    href: string;
    target?: string;
    children?: SidebarItem[];
    roles?: ActorTypeEnum[];
};

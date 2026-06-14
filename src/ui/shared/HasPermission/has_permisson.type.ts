import { ActorTypeEnum } from "@/data/enum/actor_type.enum";
import { ReactNode } from "react";

export type HasPermissonType = {
    types: ActorTypeEnum[];
    children?: ReactNode;
}
import { SnackbarStatusEnum } from "@/data/enum/snackbar_status.enum";
import { ReactNode } from "react";

type InfoMessage = {
    icon?: ReactNode;
    text: string;
    parent: string;
    className: string;
};

export type RenderInfoMessage = {
    [key in string]: InfoMessage;
};

export type Props = {
    status: SnackbarStatusEnum;
    icon?: ReactNode;
    className?: string;
}

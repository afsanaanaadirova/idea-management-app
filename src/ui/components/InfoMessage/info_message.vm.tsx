import { SnackbarStatusEnum } from "@/data/enum/snackbar_status.enum";
import PermitInfoMessageWarningIcon from "@svg/permit-infoMessage-warning.svg?react";
import { RenderInfoMessage } from "./info_message.type";

export const InfoMessageVM = () => {
    const RenderPill: RenderInfoMessage = {
        [SnackbarStatusEnum.WARNING]: { text: "Qırmızı ilə işarə edilmiş xanalar vacib doldurulmalı xanalardır!", parent: "bg-warning-50 text-warning-600 border border-warning-50 py-2.5 px-3 flex justify-start items-center gap-x-3.5 rounded-xl", className: 'text-warning-600 text-14px500', icon: <PermitInfoMessageWarningIcon/> },
        [SnackbarStatusEnum.SUCCESS]: { text: "Məlumatların tam və düzgün olduğunu təsdiq edirəm", parent: "min-h-11 bg-blue-50 text-gray-800 border border-blue-200 border-dashed py-2.5 px-3 flex justify-start items-center gap-x-3.5 rounded-xl", className: 'text-gray-900 text-14px500' },
    };
    return { RenderPill }
}

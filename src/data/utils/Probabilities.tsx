import { AppealsStatusEnum } from "@/data/enum/appeals_status.enum";
import { ReactNode } from "react";
const Probabilities = () => {
    type Pill = {
        icon?: ReactNode;
        text: string;
        parent: string;
        className: string;
    };

    type TRenderPill = {
        [key in string]: Pill;
    };

    const RenderPill: TRenderPill = {
        [AppealsStatusEnum.NEW]: { text: "Yeni", parent: "w-30 h-6 flex justify-center items-center rounded-[6px] bg-gray-100", className: 'text-gray-600 text-12px700' },
        [AppealsStatusEnum.INREVIEW]: { text: "Dəyərləndirmədə", parent: "w-30 h-6 flex justify-center items-center rounded-[6px] bg-purple-50", className: 'text-purple-600 text-12px700' },
        [AppealsStatusEnum.ACCEPTED]: { text: "Qəbul edildi", parent: "w-30 h-6 flex justify-center items-center rounded-[6px] bg-warning-50", className: 'text-warning-600 text-12px700' },
        [AppealsStatusEnum.CANCELLED]: { text: "Ləğv edildi", parent: "w-30 h-6 flex justify-center items-center rounded-[6px] bg-error-50", className: 'text-error-600 text-12px700' },
        [AppealsStatusEnum.IMPLEMENTED]: { text: "Həyata keçirildi", parent: "w-30 h-6 flex justify-center items-center rounded-[6px] bg-success-50", className: 'text-success-600 text-12px700' },
        [AppealsStatusEnum.COMMITTEEDESICION]: { text: "Komitənin qərarı", parent: "w-30 h-6 flex justify-center items-center rounded-[6px] bg-primary-50", className: 'text-primary-600 text-12px700' },
        [AppealsStatusEnum.ADMIN]: { text: "Admin", parent: "w-30 h-6 flex justify-center items-center rounded-[6px] bg-blue-50", className: 'text-blue-600 text-12px700' },
    };
    return RenderPill

}

export default Probabilities
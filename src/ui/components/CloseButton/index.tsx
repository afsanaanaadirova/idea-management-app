import { XToastify } from "@/data/assets/vectors";
import { CloseButtonType } from "./close_button.type";

export default function CloseButton({ status }: CloseButtonType) {
    let color = "black";

    switch (status) {
        case "success":
            color = "success-600";
            break;
        case "error":
            color = "error-600";
            break;
        case "warning":
            color = "warning-600";
            break;
        case "info":
            color = "primary-600";
            break;
    }

    return (
        <div className="w-5 h-full flex justify-center items-center ml-auto">
            <XToastify className={`text-${color} size-3`} />
        </div>
    )
}
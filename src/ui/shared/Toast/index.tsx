import { InfoSVG } from "@/data/assets/vectors";
import { SnackbarStatusEnum } from "@/data/enum/snackbar_status.enum";
import CloseButton from "@/ui/components/CloseButton";
import { toast, ToastOptions } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const handleSnackbar = (
  status: SnackbarStatusEnum,
  message: string,
  options?: Record<string, ToastOptions<unknown>>
) => {
  const statusSnackbar = {
    success: () => toast.success(message, options),
    error: () => toast.error(message, options),
    warning: () => toast.warning(message, options),
    info: () => toast.info(message, options),
  };

  return statusSnackbar[status as keyof typeof statusSnackbar]();
};

export const toastify = {
  success: (message?: string, time?: number) => {
    snackbar(SnackbarStatusEnum.SUCCESS, message ?? "Məxaric edilmiş icazə təsdiqləndi", {
      closeButton: <CloseButton status="success" />,
      icon: <div className={`size-full flex bg-success-50 justify-center items-center rounded-full`}>
        <div className={`size-10 p-1 border-5 border-success-200 bg-success-500 rounded-full flex justify-center items-center`}>
          <InfoSVG className="text-white size-10" />
        </div>
      </div>,
      position: "bottom-right",
      autoClose: time || 5000,
    });
  },
  info: (message?: string) => {
    snackbar(SnackbarStatusEnum.INFO, message ?? "Məxaric edilmiş icazə göndərildi", {
      closeButton: <CloseButton status="info" />,
      icon: <div className={`size-full flex bg-primary-50 justify-center items-center rounded-full`}>
        <div className={`size-10 p-1 border-5 border-primary-200 bg-primary-500 rounded-full flex justify-center items-center`}>
          <InfoSVG className="text-white size-10" />
        </div>
      </div>,
      position: "bottom-right",
      autoClose: 5000,
    });
  },
  warning: (message?: string) => {
    snackbar(SnackbarStatusEnum.WARNING, message ?? "Məxaric edilmiş icazə geri qaytarıldı", {
      closeButton: <CloseButton status="warning" />,
      icon: <div className={`size-full flex bg-warning-50 justify-center items-center rounded-full`}>
        <div className={`size-10 p-1 border-5 border-warning-200 bg-warning-500 rounded-full flex justify-center items-center`}>
          <InfoSVG className="text-white size-10" />
        </div>
      </div>,
      position: "bottom-right",
      autoClose: 5000,
    });
  },
  error: (message?: string, time?: number) => {
    snackbar(SnackbarStatusEnum.ERROR, message ?? "Məxaric edilmiş icazə silindi", {
      closeButton: <CloseButton status="error" />,
      icon: <div className={`size-full flex bg-error-50 justify-center items-center rounded-full`}>
        <div className={`size-10 p-1 border-5 border-error-200 bg-error-500 rounded-full flex justify-center items-center`}>
          <InfoSVG className="text-white size-10" />
        </div>
      </div>,
      position: "bottom-right",
      autoClose: time || 5000,
    });
  },
}

export const snackbar = (
  status: SnackbarStatusEnum,
  message: string,
  options?: Record<string, any>,
) => {
  return handleSnackbar(status, message, options);
};
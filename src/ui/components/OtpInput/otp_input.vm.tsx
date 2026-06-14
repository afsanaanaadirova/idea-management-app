import { useCriterions } from "@/app/entities/criterions/api/criterionsApi";
import { useIdeaVerifyApi } from "@/app/entities/ideas/api/idea_verify.api";
import { useAppDispatch } from "@/app/hooks/useRedux";
import { setModal } from "@/app/store/modalSlice";
import { ModalTypeEnum } from "@/data/enum/modal_type.enum";
import { toastify } from "@/ui/shared/Toast";
import { useState } from "react";
import { useFormContext } from "react-hook-form";

const OtpInputComponentVM = (props?: { appealId?: number }) => {
    const dispatch = useAppDispatch()
    const ideaVerifyApi = useIdeaVerifyApi()
    const methods = useFormContext()
  const { data: criterions } = useCriterions();
    const [{ otp, numInputs }, setConfig] = useState({
        otp: '',
        numInputs: 6,
        separator: '-',
        minLength: 0,
        maxLength: 40,
        placeholder: '',
        inputType: 'text' as const,
    });
    const handleOTPChange = (otp: string) => {
        setConfig((prevConfig) => ({ ...prevConfig, otp }));
    };

    const clearOtp = () => {
        setConfig((prevConfig) => ({ ...prevConfig, otp: '' }));
        dispatch(setModal({ isOpen: true, type: ModalTypeEnum.IDEA_NOT_SUBMITTED_MODAL, className: "" }))
    };
    const handleSubmit = () => {
        // event.preventDefault();
        setConfig((prevConfig) => ({ ...prevConfig, otp: '' }));
        if (!props?.appealId) return false;

        methods.reset(
            {
                applier: { name: "", surname: "", patronymic: "", email: "" },
                organisationId: 0,
                topic: "",
                text: "",
                criterions: criterions?.map((x) => ({
                    id: x.id,
                    value: "",
                    check: false,
                })) || [],
                appealFiles: [],
            }
        )

        console.log('applier.email', methods.getValues("applier.email"))
        const payload = {
            appealId: props?.appealId,
            code: '150101'
        }
        ideaVerifyApi.mutate(payload, {
            onSuccess: () => {
                toastify.success("Əməliyyat uğurla tamamlandı");
                dispatch(setModal({ isOpen: true, type: ModalTypeEnum.IDEA_SUBMITTED_MODAL, className: "" }));
            },
            onError: () => {
                toastify.error("Uğursuz əməliyyat");
            }
        });
    };
    return {
        otp,
        numInputs,
        handleOTPChange,
        clearOtp,
        handleSubmit
    }
}

export default OtpInputComponentVM

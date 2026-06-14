import { createCommentApi } from "@/app/entities/ideas/api/create_comment.api";
import { FeedbackModelLeader } from "@/app/entities/modal/models/feedback.model";
import { feedbackLeaderModalSchema } from "@/app/entities/modal/schemas/feedback.schema";
import { useAppDispatch, useAppSelector } from "@/app/hooks/useRedux";
import { setResetModal } from "@/app/store/modalSlice";
import { toastify } from "@/ui/shared/Toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

function AddCommentModalVM(props?: { parentId?: number, appealId?: number }) {
    const dispatch = useAppDispatch();
    const modal = useAppSelector((state) => state.modal);
    const createComment = createCommentApi();
    const methods = useForm<FeedbackModelLeader>({
        resolver: zodResolver(feedbackLeaderModalSchema),
        mode: "onChange",
        defaultValues: {
            comment: "",
            mark: 0,
        },
    });

    const { watch, handleSubmit, formState: { isValid } } = methods;
    const comment = watch("comment") || "";
    const mark = watch("mark") || 0;

    const onSubmit = handleSubmit((data) => {
        if (!props?.appealId) return;

        const payload = {
            parentId: props.parentId ?? null,
            appealId: props.appealId,
            comment: data.comment,
            mark: props.parentId == null ? (data.mark ?? 0) : null,
        };

        createComment.mutate(payload, {
            onSuccess: () => {
                toastify.success(
                    props.parentId == null
                        ? "Rəyiniz və dəyərləndirməniz uğurla göndərildi"
                        : "Rəyiniz uğurla göndərildi"
                );
                dispatch(setResetModal());
                methods.reset();
            },
            onError: () => {
                toastify.error("Xəta baş verdi");
            }
        });
    });

    const handleClose = () => {
        dispatch(setResetModal());
    };

    const isSubmitDisabled = !isValid || createComment.isPending;

    return {
        methods,
        onSubmit,
        modal,
        handleClose,
        isSubmitDisabled,
        mark,
        comment,
        parentId: props?.parentId,
        isLoading: createComment.isPending
    };
}

export default AddCommentModalVM;
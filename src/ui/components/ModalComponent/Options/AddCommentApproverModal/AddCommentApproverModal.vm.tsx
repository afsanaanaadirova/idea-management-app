import { createCommentApi } from '@/app/entities/ideas/api/create_comment.api';
import { FeedbackModelApprover } from '@/app/entities/modal/models/feedback.model';
import { feedbackApproverModalSchema } from '@/app/entities/modal/schemas/feedback.schema';
import { useAppDispatch, useAppSelector } from '@/app/hooks/useRedux';
import { setResetModal } from '@/app/store/modalSlice';
import { toastify } from '@/ui/shared/Toast';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

function AddCommentApproverModalVM(props?: { appealId?: number, parentId?: number }) {
    const dispatch = useAppDispatch();
    const modal = useAppSelector((state) => state.modal);
    const createComment = createCommentApi();

    const methods = useForm<FeedbackModelApprover>({
        resolver: zodResolver(feedbackApproverModalSchema),
        defaultValues: {
            comment: "",
            mark: null
        },
    });

     const { formState: { isValid } } = methods;
    const comment = methods.watch("comment") || "";
    const mark = methods.watch("mark") || 0;
    
    const onSubmit = methods.handleSubmit((data) => {
        if (!props?.appealId) {
            toastify.error("Appeal ID tapılmadı");
            return;
        }
        const payload = {
            parentId: props?.parentId ?? null,
            appealId: props.appealId,
            comment: data.comment,
            mark: props.parentId == null ? (data.mark ?? 0) : null,
        };

        createComment.mutate(payload, {
            onSuccess: () => {
                toastify.success("Rəyiniz uğurla göndərildi")
                dispatch(setResetModal());
                methods.reset();
            },
            onError: () => {
                toastify.error("Xəta baş verdi");
            }
        });
    });


    // const onSubmit = methods.handleSubmit(() => {
    //     toastify.success("Rəyiniz və dəyərləndirməniz uğurla göndərildi")
    //     dispatch(setResetModal())
    // })

    const handleClose = () => {
        dispatch(setResetModal())
    }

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
    }
}

export default AddCommentApproverModalVM
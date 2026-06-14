import { createCommentApi } from '@/app/entities/ideas/api/create_comment.api';
import { FeedbackModelOperator } from '@/app/entities/modal/models/feedback.model';
import { feedbackOperatorModalSchema } from '@/app/entities/modal/schemas/feedback.schema';
import { useAppDispatch, useAppSelector } from '@/app/hooks/useRedux';
import { setResetModal } from '@/app/store/modalSlice';
import { toastify } from '@/ui/shared/Toast';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

function AddCommentOperatorModalVM(props?: { appealId?: number,parentId?:number }) {
    const dispatch = useAppDispatch();
    const modal = useAppSelector((state) => state.modal);
    const createComment = createCommentApi();

    const methods = useForm<FeedbackModelOperator>({
        resolver: zodResolver(feedbackOperatorModalSchema),
        defaultValues: {
            comment: ""
        },
    });
    const comment = methods.watch('comment') || '';

    const onSubmit = methods.handleSubmit((data) => {
        if (!props?.appealId) {
            toastify.error("Appeal ID tapılmadı");
            return;
        }
        const payload = {
            parentId: props?.parentId ?? null,
            appealId: props?.appealId,
            comment: data.comment,
            mark: null,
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
    const handleClose = () => {
        dispatch(setResetModal())
    }

    let isSubmitDisabled = false;

    if (comment.trim() === '') {
        isSubmitDisabled = true;
    }

    return {
        methods,
        onSubmit,
        modal,
        handleClose,
        isSubmitDisabled,
        comment
    }
}

export default AddCommentOperatorModalVM


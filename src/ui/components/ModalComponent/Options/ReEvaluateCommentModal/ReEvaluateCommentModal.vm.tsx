import { useUpdateCommentMarkApi } from '@/app/entities/ideas/api/update_comment_mark.api';
import { FeedbackModelReEvaluate } from '@/app/entities/modal/models/feedback.model';
import { feedbackReEvaluateModalSchema } from '@/app/entities/modal/schemas/feedback.schema';
import { useAppDispatch, useAppSelector } from '@/app/hooks/useRedux';
import { setModal, setResetModal } from '@/app/store/modalSlice';
import { toastify } from '@/ui/shared/Toast';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

function ReEvaluateCommentModalVM() {
    const dispatch = useAppDispatch();
    const modal = useAppSelector((state) => state.modal);
    const commentId = modal.value || 0;

    const updateCommentMark = useUpdateCommentMarkApi(commentId);

    const methods = useForm<FeedbackModelReEvaluate>({
        resolver: zodResolver(feedbackReEvaluateModalSchema),
        defaultValues: {
            mark: 0
        },
    });

    const rating = methods.watch('mark') || 0;

    const onSubmit = methods.handleSubmit((data) => {
        if (data.mark === undefined || data.mark === 0) {
            toastify.error("Zəhmət olmasa qiymət seçin");
            return;
        }

        const payload = {
            mark: data.mark
        };

        updateCommentMark.mutate(payload, {
            onSuccess: () => {
                toastify.success("Dəyərləndirməniz uğurla yeniləndi");
                dispatch(setModal({ isOpen: false, type: null }));
                dispatch(setResetModal());
            },
            onError: (error) => {
                console.error('API Error:', error);
                toastify.error("Xəta baş verdi");
            }
        });
    });

    const handleClose = () => {
        dispatch(setResetModal())
    }

    let isSubmitDisabled = false;

    if (rating === 0) {
        isSubmitDisabled = true;
    }

    return {
        methods,
        onSubmit,
        modal,
        handleClose,
        isSubmitDisabled,
        rating
    }
}

export default ReEvaluateCommentModalVM
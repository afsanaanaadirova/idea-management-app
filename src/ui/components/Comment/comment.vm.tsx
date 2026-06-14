import { useAppDispatch } from '@/app/hooks/useRedux';
import { ActorTypeEnum } from '@/data/enum/actor_type.enum';
import { useState, useEffect } from 'react';
import { CommentVMType } from './comment.type';
import { getCookie } from '@/app/utils/cookies';
import { jwtDecode } from 'jwt-decode';

function CommentVM({ rating, userId, nestedComments }: CommentVMType) {
    const [visibleEdit, setVisibleEdit] = useState(false);
    const [canEdit, setCanEdit] = useState(false);
    const hasRating = rating !== null;
    
    const hasNestedComments = nestedComments && nestedComments.length > 0;

    const token = getCookie("token");
    const decodedToken = token
        ? jwtDecode<{
            UserId: number;
            CurrentRoleId: number;
        }>(token)
        : null;

    useEffect(() => {
        if (!decodedToken) {
            setCanEdit(false);
            return;
        }

        const isLeaderOrApprover =
            decodedToken.CurrentRoleId === ActorTypeEnum.LEADER ||
            decodedToken.CurrentRoleId === ActorTypeEnum.APPROVER;

        const isCommentOwner =
            Number(userId) === Number(decodedToken.UserId);

        setCanEdit(isLeaderOrApprover || isCommentOwner);
    }, [
        decodedToken?.UserId,
        decodedToken?.CurrentRoleId,
        userId,
    ]);


    const getContainerClass = () => {
        if (hasRating && hasNestedComments) {
            return 'bg-white rounded-[20px] border border-blue-50 p-8 with-rate-multi-comment';
        } else if (hasRating) {
            return 'bg-gray-25 rounded-[20px] border border-blue-50 p-8 with-rate-comment';
        } else {
            return 'bg-white rounded-[20px] p-8 without-rate-comment';
        }
    };

    const dispatch = useAppDispatch();

    return {
        visibleEdit,
        setVisibleEdit,
        dispatch,
        getContainerClass,
        hasRating,
        hasNestedComments,
        canEdit,
        rating,
        nestedComments
    };
}

export default CommentVM;


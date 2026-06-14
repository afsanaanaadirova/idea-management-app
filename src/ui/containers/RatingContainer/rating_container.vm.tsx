import { useAppDispatch } from '@/app/hooks/useRedux';
import { ActorTypeEnum } from '@/data/enum/actor_type.enum';
import { getCookie } from '@/app/utils/cookies';
import { ModalTypeEnum } from '@/data/enum/modal_type.enum';
import { useEffect, useState } from 'react';

function RatingContainerVM(ideaStatus: number) {
    function canGiveRating(
        userRole: number,
        statusId: number
    ): boolean {
        if (!userRole || !statusId) return false;

        // Operator rolu üçün
        if (userRole === ActorTypeEnum.OPERATOR) {
            return statusId === 1 || statusId === 2;
        }

        // Rəhbər və Təsdiqləyici rolları üçün
        if (userRole === ActorTypeEnum.LEADER || userRole === ActorTypeEnum.APPROVER) {
            return statusId !== 3 && statusId !== 6;
        }

        return false;
    }

    useEffect(() => {
        const actor = getCookie("actorTypeId");
        setCanWriteComment(canGiveRating(Number(actor), ideaStatus))
    }, [ideaStatus])

    const dispatch = useAppDispatch();
    const [modalType, setModalType] = useState<ModalTypeEnum | null>(null);
    const [canWriteComment, setCanWriteComment] = useState(false);

    const getModalType = (actorType: ActorTypeEnum) => {
        switch (actorType) {
            case ActorTypeEnum.LEADER:
                return ModalTypeEnum.ADD_COMMENT_LEADER;
            case ActorTypeEnum.APPROVER:
                return ModalTypeEnum.ADD_COMMENT_APPROVER;
            case 2:
                return ModalTypeEnum.ADD_COMMENT_OPERATOR;
            default:
                return null;
        }
    };

    useEffect(() => {
        const actor = getCookie("actorTypeId");
        const actorType = Number(actor) as ActorTypeEnum;
        setModalType(getModalType(actorType));

    }, []);



    return {
        dispatch, modalType, canWriteComment
    }
}

export default RatingContainerVM
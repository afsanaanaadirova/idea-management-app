import { ModalTypeEnum } from "@/data/enum/modal_type.enum"
import { ReactElement } from "react"
import { ModalFactoryType } from "./modal_component.type"
import ChangeStatusModal from "./Options/ChangeStatusModal"
import EmailVerificationModal from "./Options/EmailVerificationModal"
import IdeaSubmittedModal from "./Options/IdeaSubmittedModal"
import IdeaNotSubmittedModal from "./Options/IdeaNotSubmittedModal"
import AddCommentLeaderModal from "./Options/AddCommentLeaderModal"
import AddCommentOperatorModal from "./Options/AddCommentOperatorModal"
import AddCommentApproverModal from "./Options/AddCommentApproverModal"
import ReEvaluateCommentModal from "./Options/ReEvaluateCommentModal"
import UpdateUserModal from "./Options/UpdateUserModal"
import UserAddModal from "./Options/UserAddModal"
import RatingTableModal from "./Options/RatingTableModal"
import ChangeRoleModal from "./Options/ChangeRoleModal"
import ApproverCriteriasDetailModal from "./Options/ApproverCriteriasDetailModal"


const ModalFactory = ({ factoryType, props }: ModalFactoryType) => {
    const checkModalInside = () => {
        const checkInside: Partial<Record<ModalTypeEnum, ReactElement>> = {
            [ModalTypeEnum.CHANGE_STATUS]: <ChangeStatusModal props={props} />,
            [ModalTypeEnum.EMAIL_VERIFICATION]: <EmailVerificationModal props={props} />,
            [ModalTypeEnum.ADD_COMMENT_LEADER]: <AddCommentLeaderModal props={props} />,
            [ModalTypeEnum.ADD_COMMENT_OPERATOR]: <AddCommentOperatorModal props={props} />,
            [ModalTypeEnum.ADD_COMMENT_APPROVER]: <AddCommentApproverModal props={props} />,
            [ModalTypeEnum.APPROVER_CRITERIAS_DETAIL]: <ApproverCriteriasDetailModal />,
            [ModalTypeEnum.RE_EVALUATE_COMMENT]: <ReEvaluateCommentModal />,
            [ModalTypeEnum.IDEA_SUBMITTED_MODAL]: <IdeaSubmittedModal />,
            [ModalTypeEnum.IDEA_NOT_SUBMITTED_MODAL]: <IdeaNotSubmittedModal />,
            [ModalTypeEnum.UPDATE_USER_MODAL]: <UpdateUserModal />,
            [ModalTypeEnum.ADD_USER_MODAL]: <UserAddModal />,
            [ModalTypeEnum.CHANGE_ROLE_MODAL]: <ChangeRoleModal />,
            [ModalTypeEnum.RATING_TABLE_MODAL]: <RatingTableModal />,
        }
        return checkInside[factoryType]
    }
    return (
        <div>
            {checkModalInside()}
        </div>
    )
}

export default ModalFactory

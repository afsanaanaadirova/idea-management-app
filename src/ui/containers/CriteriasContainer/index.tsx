import CriteriasContainerVM from './criterias_container.vm';
import { ActorTypeEnum } from '@/data/enum/actor_type.enum';
import ApproverCriteriasContainer from '../ApproverCriteriasContainer';
import LeaderCriteriasContainer from '../LeaderCriteriasContainer';
import { AppealCriterionConfirmatoryType, AppealCriterionLeaderType } from './criterias_container.type';

function CriteriasContainer({
    data,
    ideaId
}: {
    data: AppealCriterionLeaderType[] | AppealCriterionConfirmatoryType[],
    ideaId: number
}) {
    const { actor } = CriteriasContainerVM();

    if (actor === ActorTypeEnum.APPROVER) {
        return (
            <ApproverCriteriasContainer
                data={data as AppealCriterionConfirmatoryType[]}
            />
        );
    }

    return (
        <LeaderCriteriasContainer
            data={data as AppealCriterionLeaderType[]}
            ideaId={ideaId}
        />
    );
}


export default CriteriasContainer
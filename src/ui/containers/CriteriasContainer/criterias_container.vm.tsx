import { getCookie } from '@/app/utils/cookies';

function CriteriasContainerVM() {
    const actorTypeId = getCookie("actorTypeId");
    const actor = actorTypeId ? Number(actorTypeId) : null;

    return {
        actor
    }

}

export default CriteriasContainerVM
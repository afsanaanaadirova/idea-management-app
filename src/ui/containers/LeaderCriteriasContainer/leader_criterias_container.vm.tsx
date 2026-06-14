import { useEffect, useState } from 'react';
import { TableHeaderType } from '@/ui/shared/CustomTable';
import { CheckCircleSVG, XCircleSVG } from '@/data/assets/vectors';
import Checkbox from '@/ui/shared/Checkbox';
import { toastify } from '@/ui/shared/Toast';
import { getCookie } from '@/app/utils/cookies';
import { CriteriasContainerHeaderType } from './leader_criterias_container.type';
import { AppealCriterionLeaderType } from '../CriteriasContainer/criterias_container.type';
import { useCriterions } from '@/app/entities/criterions/api/criterionsApi';
import { useEvaulateCriteriaApi } from '@/app/entities/ideas/api/evaulate_criteria.api';

function LeaderCriteriasContainerVM({ data: approverCriterions, ideaId }: { data: AppealCriterionLeaderType[], ideaId: number }) {
    const { data: allCriterions } = useCriterions();

    useEffect(() => {
        for (let i in approverCriterions) {
            if (approverCriterions[i].leaderEvaluate) {
                setChanged(true)
            }
        }
    }, [approverCriterions]);

    const evaulateCriterions = useEvaulateCriteriaApi(ideaId);

    const [checkedCriterias, setCheckedCriterias] = useState<Record<number, boolean>>({});
    const [changed, setChanged] = useState<boolean>(false);

    const actorTypeId = getCookie("actorTypeId");
    const actor = actorTypeId ? Number(actorTypeId) : null;

    const handleCheckboxChange = (criteriaId: string, checked: boolean) => {
        setCheckedCriterias(prev => ({
            ...prev,
            [criteriaId]: checked
        }));
    };

    const headData: TableHeaderType<CriteriasContainerHeaderType>[] = [
        {
            id: 1,
            name: "Kriteriya",
            className: "text-12px600 text-gray-600 w-[348px] first:rounded-bl-[0px]",
            render: (row) => (
                <div className="flex flex-col justify-start">
                    <p className="text-14px500 text-gray-900">{row.id}.{row.criteria}</p>
                    <p className="text-12px400 text-gray-500">{row.criteriaDescription}</p>
                </div>
            ),
        },
        {
            id: 2,
            name: "Qeydlər",
            className: "text-12px600 text-gray-600 w-[94px]",
            render: (row) => (
                <div className="flex justify-center">
                    <p className="text-12px400 text-gray-500">{row.notes}</p>
                </div>
            ),
        },
        {
            id: 3,
            name: "Müraciətçi",
            className: "text-12px600 text-gray-600 w-[94px]",
            render: (row) => (
                <div className="flex justify-center">
                    <div className={`size-8 rounded-md ${row.applicantStatus === 'approved' ? 'bg-success-50' : 'bg-error-50'} flex justify-center items-center`}>
                        {row.applicantStatus === 'approved' ? <CheckCircleSVG className="text-white size-4" /> : <XCircleSVG className="text-white size-4" />}
                    </div>
                </div>
            ),
        },
        {
            id: 4,
            name: "Rəhbər",
            className: "text-12px600 text-gray-600 w-[94px] last:rounded-br-[0px]",
            render: (row) => (
                <div className='flex justify-center'>
                    {changed ? (
                        <div className={`size-8 rounded-md ${row.leaderStatus === 'approved' ? 'bg-success-50' : 'bg-error-50'} flex justify-center items-center`}>
                            {row.leaderStatus === 'approved' ? <CheckCircleSVG className="text-white size-4" /> : <XCircleSVG className="text-white size-4" />}
                        </div>
                    ) : (
                        <Checkbox
                            name={row.criteria}
                            className="size-7 rounded-md"
                            checked={checkedCriterias[row.id] || false}
                            onChange={(checked) => handleCheckboxChange(row.id.toString(), checked)}
                        />
                    )}
                </div>
            ),
        }
    ];

    const bodyData = allCriterions?.map((criterion) => {
        const confirmed = approverCriterions?.find(c => c.criterionId === criterion.id);

        return {
            id: criterion.id,
            criteria: criterion.title,
            criteriaDescription: criterion.description,
            notes: confirmed?.applicant?.value || '-',
            applicantStatus: confirmed?.applicant ? 'approved' : 'rejected',
            leaderStatus: confirmed?.leader ? 'approved' : 'rejected',
        };
    }) || [];

    const handleSubmit = (e: any) => {
        e.preventDefault();

        const selectedCriteriaIds = Object.entries(checkedCriterias)
            .filter(([_, isChecked]) => isChecked)
            .map(([id, _]) => ({ id: Number(id) }));

        const payload = {
            appealCriteria: selectedCriteriaIds
        };

        evaulateCriterions.mutate(payload, {
            onSuccess: () => {
                setChanged(true);
                toastify.success('Dəyişikliklər yadda saxlanıldı.');
            },
            onError: (error) => {
                console.error('API Error:', error);
                toastify.error("Xəta baş verdi");
            }
        });
    };


    return {
        headData,
        bodyData,
        handleSubmit,
        checkedCriterias,
        actor,
        changed
    }

}

export default LeaderCriteriasContainerVM
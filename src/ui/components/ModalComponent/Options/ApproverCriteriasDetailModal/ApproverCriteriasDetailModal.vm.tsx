import { TableHeaderType } from '@/ui/shared/CustomTable';
import { CheckCircleSVG, XCircleSVG } from '@/data/assets/vectors';
import { CriteriasApproverContainerHeaderType } from './ApproverCriteriasDetailModal.type';
import { useEffect } from 'react';
import { useGetApproverCriterias } from '@/app/entities/ideas/api/get_approver_criterias.api';
import { useCriterions } from '@/app/entities/criterions/api/criterionsApi';

function ApproverCriteriasDetailModalVM({ appealId, userId }: { appealId: number, userId: number }) {
    const query = `appealId=${appealId}&userId=${userId}`;
    const { data: criteriaResponse, isLoading: isCriteriaLoading } = useGetApproverCriterias(query);
    const { data: allCriterions, isLoading: isCriterionsLoading } = useCriterions();

    const isLoading = isCriteriaLoading || isCriterionsLoading;

    useEffect(() => {
        console.log("CR", allCriterions)
    }, [allCriterions])

    const headData: TableHeaderType<CriteriasApproverContainerHeaderType>[] = [
        {
            id: 1,
            name: "Kriteriya",
            className: "text-12px600 w-[500px] text-gray-600 first:rounded-bl-[0px]",
            render: (row) => (
                <div className="flex flex-col justify-start">
                    <p className="text-14px500 text-gray-900">{row.id}. {row.criteria}</p>
                    <p className="text-12px400 text-gray-500">{row.criteriaDescription}</p>
                </div>
            ),
        },
        {
            id: 2,
            name: "Qeydlər",
            className: "text-12px600 w-[94px] text-gray-600",
            render: (row) => (
                <div className="flex justify-center">
                    <p className="text-12px400 text-gray-500">{row.notes}</p>
                </div>
            ),
        },
        {
            id: 3,
            name: "Müraciətçi",
            className: "text-12px600 w-[94px] text-gray-600",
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
            className: "text-12px600 w-[94px] text-gray-600 last:rounded-br-[0px]",
            render: (row) => (
                <div className="flex justify-center">
                    <div className={`size-8 rounded-md ${row.leaderStatus === 'approved' ? 'bg-success-50' : 'bg-error-50'} flex justify-center items-center`}>
                        {row.leaderStatus === 'approved' ? <CheckCircleSVG className="text-white size-4" /> : <XCircleSVG className="text-white size-4" />}
                    </div>
                </div>
            ),
        }
    ];

    const bodyData = allCriterions?.map((criterion) => {
        const confirmed = criteriaResponse?.find(c => c.criterionId === criterion.id);

        return {
            id: criterion.id,
            criteria: criterion.title,
            criteriaDescription: criterion.description,
            notes: confirmed?.value || '-',
            applicantStatus: confirmed?.isApplicant ? 'approved' : 'rejected',
            leaderStatus: confirmed?.isLeader ? 'approved' : 'rejected',
        };
    }) || [];


    return {
        headData,
        bodyData,
        isLoading // Loading state-i return edin
    }

}

export default ApproverCriteriasDetailModalVM
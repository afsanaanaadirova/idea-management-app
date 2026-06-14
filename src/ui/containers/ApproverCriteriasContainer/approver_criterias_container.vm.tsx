import { TableHeaderType } from '@/ui/shared/CustomTable';
import { CheckCircleSVG, XCircleSVG } from '@/data/assets/vectors';
import { CriteriasApproverContainerData, CriteriasApproverContainerHeaderType } from './approver_criterias_container.type';
import { useAppDispatch, useAppSelector } from '@/app/hooks/useRedux';
import { AppealCriterionConfirmatoryType } from '../CriteriasContainer/criterias_container.type';
import { useParams } from 'react-router-dom';

function ApproverCriteriasContainerVM({ data }: { data: AppealCriterionConfirmatoryType[] }) {
    const dispatch = useAppDispatch();
    const modal = useAppSelector((state) => state.modal);

    const criteriasData: CriteriasApproverContainerData[] = data?.map((leader) => ({
        userId: leader.userId,
        fullName: leader.fullName,
        roleName: leader.roleName,
    }));

    const { id: appealId } = useParams<{ id: string }>();

    const headData: TableHeaderType<CriteriasApproverContainerHeaderType>[] = [
        {
            id: 1,
            name: "Kriteriya",
            className: "text-12px600 text-gray-600 w-[348px] first:rounded-bl-[0px]",
            render: (row) => (
                <div className="flex flex-col justify-start">
                    <p className="text-14px500 text-gray-900">{row.criteria}</p>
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
                <div className="flex justify-center">
                    <div className={`size-8 rounded-md ${row.leaderStatus === 'approved' ? 'bg-success-50' : 'bg-error-50'} flex justify-center items-center`}>
                        {row.leaderStatus === 'approved' ? <CheckCircleSVG className="text-white size-4" /> : <XCircleSVG className="text-white size-4" />}
                    </div>
                </div>
            ),
        }
    ];

    const bodyData: CriteriasApproverContainerHeaderType[] = [
        {
            id: 1,
            criteria: "1. Strateji Uyğunluq",
            criteriaDescription: "İdeya şirkətin hazırkı strateji məqsədlərinə uyğundurmu?",
            notes: "-",
            applicantStatus: "approved",
            leaderStatus: "approved",
        },
        {
            id: 2,
            criteria: "2. Müştəri Məmnuniyyəti",
            criteriaDescription: "Bu ideya müştəri üçün hansı bir dəyər yaradır və ya mövcud problemi həll edirmi?",
            notes: "-",
            applicantStatus: "rejected",
            leaderStatus: "rejected",
        },
        {
            id: 3,
            criteria: "3. Gəlir Potensialı",
            criteriaDescription: "İdeyanın həyata keçirilməsi birbaşa gəlir artımına səbəb ola bilərmi?",
            notes: "10.000 azn",
            applicantStatus: "approved",
            leaderStatus: "approved",
        },
        {
            id: 4,
            criteria: "4. Xərclərin Azaldılması",
            criteriaDescription: "Bu ideya şirkətin mövcud əməliyyat xərclərini azaltmağa kömək edirmi?",
            notes: "10.000 azn",
            applicantStatus: "approved",
            leaderStatus: "rejected",
        },
        {
            id: 5,
            criteria: "5. Texniki Reallaşdırma",
            criteriaDescription: "İdeyanı mövcud texnologiyalar və resurslar çərçivəsində həyata keçirmək mümkündürmü?",
            notes: "-",
            applicantStatus: "rejected",
            leaderStatus: "rejected",
        },
        {
            id: 6,
            criteria: "6. Bazar Tələbatı",
            criteriaDescription: "İdeya şirkətin hazırkı strateji məqsədlərinə uyğundurmu?",
            notes: "-",
            applicantStatus: "approved",
            leaderStatus: "approved",
        },
        {
            id: 7,
            criteria: "7. Unikallıq",
            criteriaDescription: "Təklif olunan ideya bazardakı rəqiblərin həllərindən fərqlidirmi?",
            notes: "-",
            applicantStatus: "approved",
            leaderStatus: "approved",
        },
        {
            id: 8,
            criteria: "8. İnnovativlik",
            criteriaDescription:
                "Bu ideya şirkət üçün tamamilə yeni bir yanaşma və ya texnologiya təklif edirmi?",
            notes: "-",
            applicantStatus: "rejected",
            leaderStatus: "rejected",
        },
        {
            id: 9,
            criteria: "9. Genişlənmə Potensialı",
            criteriaDescription:
                "İdeyanı gələcəkdə daha geniş miqyasda tətbiq etmək və ya inkişaf etdirmək olar?",
            notes: "-",
            applicantStatus: "rejected",
            leaderStatus: "rejected",
        },
        {
            id: 10,
            criteria: "10. Sürətli Nəticə",
            criteriaDescription:
                "İdeyanın ilk nəticələrini qısa müddət (məsələn, 6 ay) ərzində əldə etmək mümkündürmü?",
            notes: "-",
            applicantStatus: "approved",
            leaderStatus: "approved",
        },
    ];



    return {
        headData,
        bodyData,
        criteriasData,
        modal,
        dispatch,
        appealId
    }

}

export default ApproverCriteriasContainerVM
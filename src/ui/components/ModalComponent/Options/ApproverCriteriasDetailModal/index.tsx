import { RequestStateEnum } from '@/data/enum/request_state.enum'
import { TableContainer } from '@/ui/shared/CustomTable'
import ApproverCriteriasDetailModalVM from './ApproverCriteriasDetailModal.vm';
import { useAppSelector } from '@/app/hooks/useRedux';

function ApproverCriteriasDetailModal() {
    const modal = useAppSelector((state) => state.modal);
    const fullName = modal.formData?.fullName.trim() || '';
    const appealId = modal.formData.appealId
    const userId = modal.formData.userId
    const { headData, bodyData, isLoading } = ApproverCriteriasDetailModalVM({ appealId, userId });
    
    return (
        <div className='w-full rounded-3xl flex flex-col gap-8 relative z-8 p-8'>
            <h1 className='text-gray-900 text-24px600'>Kriteriyalar siyahısı ({fullName})</h1>
            <div className='w-full border-gray-200 rounded-b-2xl'>
                <TableContainer
                    showRange={true}
                    trClassname="border-gray-300 bg-white"
                    headClassname="bg-gray-100 rounded-t-2xl border-0"
                    headData={headData}
                    state={
                        isLoading 
                            ? RequestStateEnum.LOADING
                            : bodyData.length
                            ? RequestStateEnum.SUCCESS
                            : RequestStateEnum.EMPTY
                    }
                    bodyData={bodyData ?? null}
                />
            </div>
        </div>
    )
}

export default ApproverCriteriasDetailModal
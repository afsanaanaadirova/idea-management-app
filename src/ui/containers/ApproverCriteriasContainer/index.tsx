import { ChevronDown, EyeIcon } from '@/data/assets/vectors'
import Accordion from '@/ui/shared/Accordion'
import ApproverCriteriasContainerVM from './approver_criterias_container.vm'
import Button from '@/ui/shared/Button'
import { ButtonVariantsEnum } from '@/data/enum/button_variants.enum'
import { ModalTypeEnum } from '@/data/enum/modal_type.enum'
import { setModal } from '@/app/store/modalSlice'
import { AppealCriterionConfirmatoryType } from '../CriteriasContainer/criterias_container.type'

function ApproverCriteriasContainer({ data }: { data: AppealCriterionConfirmatoryType[] }) {
    const { criteriasData, dispatch, appealId } = ApproverCriteriasContainerVM({ data });

    return (
        <Accordion
            className='p-0'
            accordionButton={(open) =>
                <div className={`text-20px600 mx-auto p-6 w-full flex justify-between items-center ${open ? 'rounded-t-2xl bg-white border border-b-0 border-gray-200' : 'rounded-2xl bg-gray-50'}`}>
                    <div className='flex items-center gap-2'>
                        <p className='text-20px600 text-gray-800'>Kriteriyalar</p>
                        <p className="text-12px500 w-8 h-[22px] rounded-2xl bg-warning-50 text-warning-600 border border-warning-200 flex justify-center items-center">
                            {criteriasData?.length}
                        </p>
                    </div>
                    <ChevronDown className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
                </div>}
            children={
                <div className=' p-6 border border-t-0 border-gray-200 rounded-b-2xl flex flex-col gap-2'>
                    {criteriasData?.map((criterias, index) => (
                        <div key={index} className='flex items-center justify-between py-3'>
                            <div className='flex items-center gap-3'>
                                <div className='flex flex-col'>
                                    <h2 className='text-14px600 text-gray-800'>{criterias.fullName}</h2>
                                    <p className='text-12px400 text-gray-400'>{criterias.roleName}</p>
                                </div>
                            </div>
                            <Button variant={ButtonVariantsEnum.FILLED_GRAY}
                                className='w-30 h-9 rounded-lg py-2 px-3'
                                onClick={() => { dispatch(setModal({ type: ModalTypeEnum.APPROVER_CRITERIAS_DETAIL, isOpen: true, formData: { fullName: criterias.fullName, userId: criterias.userId, appealId: appealId } })) }}
                            >
                                <p className='text-14px600 text-blue-600 shrink-0'>Ətraflı bax</p>
                                <EyeIcon className='size-5 text-blue-600 shrink-0' /></Button>
                        </div>
                    ))}
                </div>
            }
        />
    )
}

export default ApproverCriteriasContainer
import { ChevronDown, SaveSVG } from '@/data/assets/vectors'
import { RequestStateEnum } from '@/data/enum/request_state.enum'
import Accordion from '@/ui/shared/Accordion'
import Button from '@/ui/shared/Button'
import { TableContainer } from '@/ui/shared/CustomTable'
import LeaderCriteriasContainerVM from './leader_criterias_container.vm'
import { ButtonVariantsEnum } from '@/data/enum/button_variants.enum'
import { AppealCriterionLeaderType } from '../CriteriasContainer/criterias_container.type'

function LeaderCriteriasContainer({data, ideaId }: { data: AppealCriterionLeaderType[], ideaId: number }) {
    const { headData, bodyData, handleSubmit, checkedCriterias, changed } = LeaderCriteriasContainerVM({ data, ideaId });

    return (
        <Accordion
            className='p-0'
            accordionButton={(open) =>
                <div className={`text-20px600 mx-auto p-6 w-full flex justify-between items-center ${open ? 'rounded-t-2xl bg-white border border-b-0 border-gray-200' : 'rounded-2xl bg-gray-50'}`}>
                    <div className='flex items-center gap-2'>
                        <p className='text-20px600 text-gray-800'>Kriteriyalar</p>
                        <p className="text-12px500 w-8 h-[22px] rounded-2xl bg-warning-50 text-warning-600 border border-warning-200 flex justify-center items-center">
                            {bodyData?.length}
                        </p>
                    </div>
                    <ChevronDown className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
                </div>}
            children={
                <div className='p-6 border border-t-0 border-gray-200 rounded-b-2xl'>
                    <form onSubmit={(e) => handleSubmit(e)} className='flex flex-col gap-2'>
                        <TableContainer
                            showRange={true}
                            trClassname="border-gray-300 bg-white"
                            headClassname="bg-gray-100 rounded-t-2xl border-0"
                            headData={headData}
                            state={
                                bodyData.length
                                    ? RequestStateEnum.SUCCESS
                                    : RequestStateEnum.EMPTY
                            }
                            bodyData={bodyData ?? null}
                        />
                        {!changed && (
                            <Button
                                type='submit'
                                disabled={!Object.values(checkedCriterias).some(value => value === true)}
                                className={`self-end w-56 h-9 rounded-md  disabled:bg-gray-300`} variant={ButtonVariantsEnum.FILLED_BLACK}
                            >
                                <p className='text-14px600 shrink-0'>Dəyişiklikləri yadda saxla</p>
                                <SaveSVG className='size-4 shrink-0' />
                            </Button>
                        )}
                    </form>
                </div>
            }
        />
    )
}

export default LeaderCriteriasContainer
import IdeasHeaderControls from "@/ui/components/IdeasHeaderControls/ideas_header_controls";
import IdeasContainerVM from "./ideas_container.vm";
import { TableContainer } from "@/ui/shared/CustomTable";
import { RequestStateEnum } from "@/data/enum/request_state.enum";
import { PermitNoResults } from "@/data/assets/vectors";

const IdeasContainer = () => {
    const { ideasResponse, headData, isFetching } = IdeasContainerVM();

    return (
        <div className="container py-8 min-h-full overflow-auto">
            <div className="flex gap-3">
                <IdeasHeaderControls />
            </div>
            {ideasResponse && ideasResponse?.ideas?.length > 0 ? (
                <div>
                    <div className="mt-4 relative">
                        {isFetching && (
                            <div className="absolute inset-0 bg-white/50 flex items-center justify-center z-10 rounded-lg">
                                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
                            </div>
                        )}
                        <TableContainer
                            showRange={true}
                            trClassname="border-gray-300 bg-white"
                            headClassname="bg-gray-50 border-0"
                            title={
                                <div className="flex items-center gap-4">
                                    <p className="text-20px700 text-gray-900">Əlavə edilmiş ən son ideyalar</p>
                                    <p className="text-12px500 w-8 h-[22px] rounded-2xl bg-warning-50 text-warning-600 border border-warning-200 flex justify-center items-center">
                                        {ideasResponse.pagination.total}
                                    </p>
                                </div>
                            }
                            headData={headData}
                            state={
                                isFetching
                                    ? RequestStateEnum.LOADING
                                    : ideasResponse.ideas.length
                                        ? RequestStateEnum.SUCCESS
                                        : RequestStateEnum.EMPTY
                            }
                            bodyData={ideasResponse?.ideas || []}
                            pagination={{
                                total: ideasResponse.pagination.total ?? 0,
                                perPage: ideasResponse.pagination.perPage
                            }}
                        />
                    </div>
                </div>
            ) : isFetching ? (
                <div className="flex items-center justify-center py-20">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-gray-900"></div>
                </div>
            ) : (
                <div className="flex flex-col gap-2 items-center justify-center text-center py-6 text-gray-500 mt-30">
                    <PermitNoResults className="w-54 h-42" />
                    <p className="text-24px500 text-gray-700">Axtarışa uyğun ideya tapılmadı</p>
                </div>
            )}
        </div>
    );
};

export default IdeasContainer;
import Loading from "@/ui/shared/Loading"
import RatingTableModalVM, { RatingIdeaModel } from "./rating_table_modal.vm"

const RatingTableModal = () => {
    const { modal } = RatingTableModalVM()
    const datas = modal.formData || []
    return (
     <div className="pt-[34px] max-h-[70vh] pb-0 2xl:pb-3 overflow-y-auto custom-model-scrollbar">
            {modal.loading ? <Loading/> :
                datas?.map((item: RatingIdeaModel) => (
                    <div
                        key={item.id}
                        className="border border-gray-200 rounded-lg p-4 mb-4 mr-5"
                    >
                        <div className="flex justify-between items-center mb-4">
                            <p className="text-gray-800 text-18px600">İdeyanın ID-si #{item.id}</p>
                            <span className="text-sm text-gray-700 text-16px500">{item.createdAt}</span>
                        </div>

                        <div className="flex justify-between items-center mb-2">
                            <span className="text-gray-500 text-16px400">Qurum</span>
                            <span className="text-gray-700 text-16px500">{item.organisationName}</span>
                        </div>

                        <div className="flex justify-between items-center">
                            <span className="text-gray-500 text-16px400">Mövzu</span>
                            <span className="text-gray-700 text-16px500">{item.topic}</span>
                        </div>
                    </div>
                ))
            }
        </div>
    )
}

export default RatingTableModal
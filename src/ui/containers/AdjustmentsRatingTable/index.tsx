import { TableContainer } from "@/ui/shared/CustomTable"
import AdjustmentsRatingTableVM from "./adjustments_rating_table.vm"
import Modal from "@/ui/shared/Modal"
import { setModal } from "@/app/store/modalSlice"
import { ModalTypeEnum } from "@/data/enum/modal_type.enum"
import { ButtonVariantsEnum } from "@/data/enum/button_variants.enum"
import ModalComponent from "@/ui/components/ModalComponent"

const AdjustmentsRatingTable = () => {
  const { headData, modal, dispatch, reportGetAll } = AdjustmentsRatingTableVM()
  return (
    <div>
      <TableContainer
        trClassname="border-gray-300 bg-white"
        headClassname="bg-gray-50 border-0"
        title={
          <div className="flex items-center gap-4">
            <p className="text-20px700 text-gray-900">Reyting cədvəli</p>
            <p className="text-12px500 w-8 h-[22px] rounded-2xl bg-warning-50 text-[#E62E05] border border-warning-200 flex justify-center items-center">
              {reportGetAll.data?.totalCount || "0"}
            </p>
          </div>
        }
        showRange={true}
        headData={headData}
        bodyData={reportGetAll.data?.ratings ?? []}
        pagination={{
          total: reportGetAll.data?.totalCount ?? 0,
          perPage: (reportGetAll.data?.pageSize ?? 0),
        }}
        titleClassname="text-20px700"
      />
      <Modal
        visible={modal.isOpen && modal.type === ModalTypeEnum.RATING_TABLE_MODAL}
        setVisible={(val) => dispatch(setModal({
          isOpen: val,
          type: ModalTypeEnum.RATING_TABLE_MODAL
        }))}
        dialogClassName="rounded-3xl bg-white w-[712px] py-[34px] pl-[32px] pr-2 max-h-[80vh]"
        backgroundClassName="bg-modalBackground backdrop-blur-lg"
        closeIconClassName="right-4 top-0"
        hasClose={true}
        title="İdeya siyahısı"
      >
        <ModalComponent
          factoryType={ModalTypeEnum.RATING_TABLE_MODAL}
          variant={ButtonVariantsEnum.FILLED_WARNING}
          onClick={() => { }}
          modal={modal}
        />
      </Modal>
    </div>
  )
}

export default AdjustmentsRatingTable
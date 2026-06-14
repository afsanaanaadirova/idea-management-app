import { useAppDispatch, useAppSelector } from "@/app/hooks/useRedux";
import { setModal } from "@/app/store/modalSlice";
import { PermitEye } from "@/data/assets/vectors";
import { ButtonVariantsEnum } from "@/data/enum/button_variants.enum";
import Button from "@/ui/shared/Button";
import { TableHeaderType } from "@/ui/shared/CustomTable";
import { ModalTypeEnum } from "@/data/enum/modal_type.enum";
import { useReportGetAllApi } from "@/app/entities/report/api/report_get_all.api";
import { RatingModel } from "@/app/entities/report/models/report_get_all.model";
import { useRatingGetIdea } from "@/app/entities/report/api/rating_get_idea.api";
import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";

const AdjustmentsRatingTableVM = () => {
  const modal = useAppSelector((state) => state.modal);
  const dispatch = useAppDispatch();
  const [searchParams] = useSearchParams();
  const reportGetAll = useReportGetAllApi("?" + searchParams.toString())
  const query =
  modal.value?.applierId && modal.value?.organisationId
    ? `applierId=${modal.value.applierId}&organisationId=${modal.value.organisationId}`
    : undefined;

const { data, isLoading } = useRatingGetIdea(query);

   useEffect(() => {
      dispatch(
        setModal({
          ...modal,
          formData: data,
          loading:isLoading
        })
      );
  }, [data]);

  const headData: TableHeaderType<RatingModel>[] = [
    {
      id: 1,
      name: "Ad Soyad",
      className: "text-12px600 text-gray-600 ",
      render: (row) => (
        <h4 className="text-14px500 text-gray-900 leading-5">{row.applierFullName}</h4>
      ),
    },
    {
      id: 2,
      name: "Qurumun adı",
      className: "text-12px600 text-gray-600 ",
      render: (row) => (
        <h4 className="text-14px500 text-gray-900 leading-5">
          {row.organisationName}
        </h4>
      ),
    },
    {
      id: 3,
      name: "İdeya sayı",
      className: "text-12px600 text-gray-600 ",
      render: (row) => <h4 className="text-14px500 text-gray-900 leading-5">{row.ideaCount} </h4>,
    },
    {
      id: 4,
      name: "Ətraflı",
      className: "w-[106px]  text-center",
      render: (row) => {
        return (
          <div className="flex justify-center">
            <Button
              className="w-9 h-9 p-0 border-none rounded-lg transition-transform duration-200 cursor-pointer! bg-blue-50"
              variant={ButtonVariantsEnum.EMPTY}
              onClick={() => {
                dispatch(
                  setModal({
                    isOpen: true,
                    type: ModalTypeEnum.RATING_TABLE_MODAL,
                    value: {
                      applierId:row.mainId,
                      organisationId:row.organisationId
                    },
                  })
                )
              }}
            >
              <PermitEye />
            </Button>
          </div>
        );
      },
    },
  ];

  return { headData, modal, dispatch, reportGetAll, data };
};

export default AdjustmentsRatingTableVM;

import { useOrganisations } from "@/app/entities/dropdowns/api/organisations.api";
import { useAppDispatch, useAppSelector } from "@/app/hooks/useRedux";
import { useHeaderContent } from "@/app/hooks/userHeaderContent";
import { setModal } from "@/app/store/modalSlice";
import { ButtonVariantsEnum } from "@/data/enum/button_variants.enum";
import { ModalTypeEnum } from "@/data/enum/modal_type.enum";
import ModalComponent from "@/ui/components/ModalComponent";
import { ReactElement, useState } from "react";
import { useSearchParams } from "react-router-dom";

const AdjustmentsContainerVM = () => {
  const [userId, setUserId] = useState();
  useHeaderContent({
    title: "İstifadəçilər",
  });
  const modal = useAppSelector((state) => state.modal);
  const dispatch = useAppDispatch();
  const organisations = useOrganisations();
  const [, setSearchParams] = useSearchParams();
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const checkModalInside = () => {
    const checkModal: Partial<Record<ModalTypeEnum, ReactElement>> = {
      [ModalTypeEnum.UPDATE_USER_MODAL]: (
        <div className="">
          <ModalComponent
            factoryType={ModalTypeEnum.UPDATE_USER_MODAL}
            variant={ButtonVariantsEnum.FILLED_WARNING}
            onClick={() => {
              dispatch(
                setModal({
                  isOpen: true,
                  type: ModalTypeEnum.UPDATE_USER_MODAL,
                  className: "",
                  title: "Yeni istifadəçi əlavə et",
                }),
              );
            }}
            modal={modal}
          />
        </div>
      ),
      [ModalTypeEnum.ADD_USER_MODAL]: (
        <div className="">
          <ModalComponent
            factoryType={ModalTypeEnum.ADD_USER_MODAL}
            variant={ButtonVariantsEnum.FILLED_WARNING}
            onClick={() => {
              dispatch(
                setModal({
                  isOpen: true,
                  type: ModalTypeEnum.ADD_USER_MODAL,
                  className: "px-8",
                  title: "Yeni istifadəçi əlavə et",
                }),
              );
            }}
            modal={modal}
          />
        </div>
      ),
    };
    return modal.type && checkModal[modal.type];
  };

  const modalVisibleTypes = [
    ModalTypeEnum.UPDATE_USER_MODAL,
    ModalTypeEnum.ADD_USER_MODAL,
  ];
  const hasCloseModal = () => {
    if (
      modal.type === ModalTypeEnum.ADD_USER_MODAL ||
      modal.type === ModalTypeEnum.UPDATE_USER_MODAL
    ) {
      return true;
    } else {
      return false;
    }
  };

  return {
    modal,
    dispatch,
    checkModalInside,
    modalVisibleTypes,
    hasCloseModal,
    userId,
    setUserId,
    organisations,
    setSearchParams,
    selectedId,
    setSelectedId,
  };
};

export default AdjustmentsContainerVM;

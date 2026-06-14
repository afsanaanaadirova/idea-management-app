import { useAppealClaims } from "@/app/entities/dropdowns/api/appealClaims.api";
import { ChangeStatusModel } from "@/app/entities/ideas/models/ChangeStatusModel";
import { ChangeStatusSchema } from "@/app/entities/ideas/schemas/changeStatus.schema";
import { useAppDispatch, useAppSelector } from "@/app/hooks/useRedux";
import { setModal, setResetModal } from "@/app/store/modalSlice";
import { getCookie } from "@/app/utils/cookies";
import { ActorTypeEnum } from "@/data/enum/actor_type.enum";
import { AppealsStatusEnum } from "@/data/enum/appeals_status.enum";
import { ModalTypeEnum } from "@/data/enum/modal_type.enum";
import { SelectDataType } from "@/ui/shared/Select/select.type";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

function ChangeStatusModalVM(props?: { roleId?: number, statusId?: number }) {
  const dispatch = useAppDispatch();
  const modal = useAppSelector((state) => state.modal);
  const actorTypeId = getCookie("actorTypeId");
  const actor = actorTypeId ? Number(actorTypeId) : null;
  const { data: appealClaims } = useAppealClaims(`?roleId=${props?.roleId}&statusId=${props?.statusId}`)

  const methods = useForm<ChangeStatusModel>({
    resolver: zodResolver(ChangeStatusSchema),
    mode: "onChange",
    defaultValues: {
      status: null,
      text: ""
    },
  });
  const onSubmitStatus = methods.handleSubmit(
    (data) => {
      dispatch(
        setModal({
          isOpen: true,
          title: "Statusu dəyişdirməyə əminsiniz ?",
          type: ModalTypeEnum.STATUS_CHANGE_CONFIRM,
          description:
            "Bu əməliyyat statusu yeniləyəcək. Davam etmək istədiyinizdən əmin olun",
          className: "",
          value: data
        }),
      );
      methods.reset();
    },
    (err) => console.log("ERR", err),
  );

  const getStatusOptions = (): SelectDataType[] => {
    if (actor === ActorTypeEnum.OPERATOR) {
      return [
        { id: AppealsStatusEnum.INREVIEW, name: "Dəyərləndirmədə" },
        { id: AppealsStatusEnum.CANCELLED, name: "Ləğv edildi" },
      ];
    }

    if (actor === ActorTypeEnum.LEADER) {
      return [
        { id: AppealsStatusEnum.ACCEPTED, name: "Qəbul edildi" },
        { id: AppealsStatusEnum.CANCELLED, name: "Ləğv edildi" },
        { id: AppealsStatusEnum.COMMITTEEDESICION, name: "Komitənin qərarı" },
      ];
    }

    if (actor === ActorTypeEnum.APPROVER) {
      return [
        { id: AppealsStatusEnum.IMPLEMENTED, name: "Həyata keçirildi" },
        { id: AppealsStatusEnum.CANCELLED, name: "Ləğv edildi" },
      ];
    }

    return [];
  };

  const statusOptions = getStatusOptions();

  const handleClose = (onCloseButton?: () => void) => {
    dispatch(setResetModal());
    onCloseButton?.();
  };

  return {
    dispatch,
    handleClose,
    modal,
    statusOptions,
    methods,
    onSubmitStatus,
    appealClaims
  };
}

export default ChangeStatusModalVM;

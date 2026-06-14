import { useGetRoles } from "@/app/entities/dropdowns/api/get_roles.api";
import { useOrganisations } from "@/app/entities/dropdowns/api/organisations.api";
import { userUpdateFormSchema } from "@/app/entities/user/schemas/formValidations/user_update.form.schema";
import { useAppDispatch, useAppSelector } from "@/app/hooks/useRedux";
import { setModal } from "@/app/store/modalSlice";
import { ModalTypeEnum } from "@/data/enum/modal_type.enum";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

const PermissionPanelFormVM = ({ userId }: any) => {
  const modal = useAppSelector((state) => state.modal);
  const dispatch = useAppDispatch();
  const organisations = useOrganisations();
  const { data: roles } = useGetRoles();
  const methods = useForm({
    resolver: zodResolver(userUpdateFormSchema),
    defaultValues: {
      organisationId: 0,
      roleIds: [],
    },
  });

  const onSubmit = methods.handleSubmit(
    (data) => {
      dispatch(
        setModal({
          isOpen: true,
          type: ModalTypeEnum.UPDATE_USER_MODAL,
          className: "",
          formData: data,
          value: userId,
        }),
      );
      methods.reset();
    },
    (err) => console.log("ERR-Message", err),
  );

  return { methods, modal, dispatch, onSubmit, organisations, roles };
};

export default PermissionPanelFormVM;

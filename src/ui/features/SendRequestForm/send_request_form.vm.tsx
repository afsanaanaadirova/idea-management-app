import { useCriterions } from "@/app/entities/criterions/api/criterionsApi";
import { useOrganisations } from "@/app/entities/dropdowns/api/organisations.api";
import { createIdeaApi } from "@/app/entities/ideas/api/create_idea.api";
import { useGetApplierInfoByEmail } from "@/app/entities/ideas/api/get_applier_info_by_email";
import { CreateIdeaModel } from "@/app/entities/ideas/models/create_idea.model";
import { createIdeaSchema } from "@/app/entities/ideas/schemas/create_idea.schema";
import { useDebounce } from "@/app/hooks/useDebounce";
import { useAppDispatch, useAppSelector } from "@/app/hooks/useRedux";
import { setModal } from "@/app/store/modalSlice";
import { ButtonVariantsEnum } from "@/data/enum/button_variants.enum";
import { ModalTypeEnum } from "@/data/enum/modal_type.enum";
import ModalComponent from "@/ui/components/ModalComponent";
import { zodResolver } from "@hookform/resolvers/zod";
import { ReactElement, useEffect, useState } from "react";
import { useForm } from "react-hook-form";

const SendRequestFormVM = () => {
  const modal = useAppSelector((state) => state.modal);
  const dispatch = useAppDispatch();
  const createIdea = createIdeaApi();
  const { data: organizations } = useOrganisations();
  const { data: criterions } = useCriterions();
  const [createIdeaid, setCreateIdeaId] = useState<number>()
  const [isApplierAutoFilled, setIsApplierAutoFilled] = useState(true);

  const methods = useForm<CreateIdeaModel>({
    resolver: zodResolver(createIdeaSchema),
    mode: "onChange",
    defaultValues: {
      applier: { name: "", surname: "", patronymic: "", email: "" },
      organisationId: 0,
      topic: "",
      text: "",
      criterions: criterions?.map((x) => ({
        id: x.id,
        value: "",
        check: false,
      })) || [],
      appealFiles: [],
    },
  });
  const email = methods.watch("applier.email");
  const debouncedEmail = useDebounce(email, 500);

  const { data: applierData } = useGetApplierInfoByEmail(debouncedEmail || "");
  
  useEffect(() => {
    if (!debouncedEmail) return;

    methods.setValue("applier.name", "");
    methods.setValue("applier.surname", "");
    methods.setValue("applier.patronymic", "");

    const isValid = methods.getFieldState("applier.email").invalid === false;
    setIsApplierAutoFilled(!isValid);
  }, [debouncedEmail]);

  useEffect(() => {
    if (!applierData?.data) return;
    const { name, surname, patronymic } = applierData.data;
    methods.setValue("applier.name", name || "");
    methods.setValue("applier.surname", surname || "");
    methods.setValue("applier.patronymic", patronymic || "");

    setIsApplierAutoFilled(true);
  }, [applierData]);

  useEffect(() => {
    if (criterions?.length) {
      methods.setValue(
        "criterions",
        criterions.map((x) => ({
          id: x.id,
          value: "",
          check: false,
        }))
      );
    }
  }, [criterions]);

  const onSubmit = methods.handleSubmit((form) => {
    const filteredCriterions = form.criterions
      .filter(c => c.check)
      .map(c => ({
        id: Number(c.id),
        value: c.value || ""
      }));
    const payload = {
      ...form,
      criterions: filteredCriterions,
    };

    const email = methods.watch('applier.email');
    createIdea.mutate(payload as unknown as CreateIdeaModel, {
      onSuccess: (data: unknown) => {
        const res = data as { data: number };
        setCreateIdeaId(res?.data)
        dispatch(setModal({
          isOpen: true,
          type: ModalTypeEnum.EMAIL_VERIFICATION,
          className: "",
          value: email
        }));
      },
      onError: () => {
        dispatch(setModal({
          isOpen: true,
          type: ModalTypeEnum.IDEA_NOT_SUBMITTED_MODAL,
          className: "",
        }));
      }
    });
  }
  );



  const checkModalInside = () => {
    const checkModal: Partial<Record<ModalTypeEnum, ReactElement>> = {
      [ModalTypeEnum.EMAIL_VERIFICATION]: (
        <ModalComponent
          factoryType={ModalTypeEnum.EMAIL_VERIFICATION}
          variant={ButtonVariantsEnum.FILLED_WARNING}
          onClick={() => { }}
          modal={modal}
          props={{ appealId: createIdeaid }}
        />
      ),
      [ModalTypeEnum.IDEA_SUBMITTED_MODAL]: (
        <ModalComponent
          factoryType={ModalTypeEnum.IDEA_SUBMITTED_MODAL}
          variant={ButtonVariantsEnum.FILLED_WARNING}
          onClick={() => { }}
          modal={modal}
        />
      ),
      [ModalTypeEnum.IDEA_NOT_SUBMITTED_MODAL]: (
        <ModalComponent
          factoryType={ModalTypeEnum.IDEA_NOT_SUBMITTED_MODAL}
          variant={ButtonVariantsEnum.FILLED_WARNING}
          onClick={() => { }}
          modal={modal}
        />
      ),
    };
    return modal.type ? checkModal[modal.type] : null;
  };

  const modalVisibleTypes = [
    ModalTypeEnum.EMAIL_VERIFICATION,
    ModalTypeEnum.IDEA_SUBMITTED_MODAL,
    ModalTypeEnum.IDEA_NOT_SUBMITTED_MODAL,
  ];


  return {
    methods,
    modal,
    dispatch,
    onSubmit,
    checkModalInside,
    modalVisibleTypes,
    criterions,
    organizations,
    isFormValid: methods.formState.isValid,
    isApplierAutoFilled,
  };
};

export default SendRequestFormVM;
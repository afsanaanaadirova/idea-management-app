import { SendIcon } from "@/data/assets/vectors";
import Button from "@/ui/shared/Button";
import Form from "@/ui/shared/Form";
import Input from "@/ui/shared/Input-v1";
import MultipleFileUpload from "@/ui/shared/MultipleFileUpload";
import Select from "@/ui/shared/Select";
import TextArea from "@/ui/shared/Textarea";
import SendRequestFormVM from "./send_request_form.vm";
import CriteriaSection from "@/ui/components/CriteriaAccordion";
import { setModal } from "@/app/store/modalSlice";
import Modal from "@/ui/shared/Modal";
import { useAppSelector } from "@/app/hooks/useRedux";

const SendRequestForm = () => {
  const {
    methods,
    modal,
    dispatch,
    onSubmit,
    checkModalInside,
    modalVisibleTypes,
    criterions,
    organizations,
    isApplierAutoFilled,
  } = SendRequestFormVM();

  const showSidebar = useAppSelector(
    (state) => state.mobileScreenChange.showSidebar
  );
  return (
    <div
      className={`min-h-[660px] max-h-[calc(80vh-50px)] overflow-y-auto md:max-h-full md:overflow-hidden md:min-h-full flex flex-col pt-0 mt-8 md:pt-6 md:mt-0 lg:pt-20 ${showSidebar ? "hidden" : "block"
        } lg:block sm:py-[94.5px] sm:px-16 sm:border rounded-3xl lg:rounded-none lg:rounded-r-[40px] basis-[55%] max-w-[780px] bg-white `}
    >
      <div className="border rounded-3xl p-6 border-gray-200">
        <h4 className="text-30px500 text-gray-900 pb-6">
          Müraciət göndər
        </h4>
        <Form
          methods={methods}
          onSubmit={onSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-8"
        >
          <div className="flex flex-col">
            <label className="pb-2">Email<span className="text-red-500 ml-1">*</span></label>
            <Input
              name="applier.email"
              label="Emaili daxil edin..."
            />
          </div>
          <div className="flex flex-col">
            <label className="pb-2">Ad<span className="text-red-500 ml-1">*</span></label>
            <Input name="applier.name" label="Adınızı daxil edin..."
              disabled={isApplierAutoFilled} />
          </div>

          <div className="flex flex-col">
            <label className="pb-2">Soyad<span className="text-red-500 ml-1">*</span></label>
            <Input
              name="applier.surname"
              label="Soyadınızı daxil edin..."
              disabled={isApplierAutoFilled}
            />
          </div>

          <div className="flex flex-col">
            <label className="pb-2">Ata adı<span className="text-red-500 ml-1">*</span></label>
            <Input
              name="applier.patronymic"
              label="Ata adınızı daxil edin..."
              disabled={isApplierAutoFilled}
            />
          </div>

          <div className="flex flex-col">
            <label className="pb-2 flex">
              Qurum <span className="text-red-500 ml-1">*</span>
            </label>
            <Select
              name="organisationId"
              placeholder="Qurum seçin..."
              data={organizations ?? []}
              labelClassname="text-gray-400"
              buttonClassname="rounded-2xl border-gray-200"
            />
          </div>

          <div className="flex flex-col">
            <label className="pb-2">
              İdeyanın mövzusu{" "}
              <span className="text-red-500 ml-1">*</span>
            </label>
            <Input name="topic" label="Mövzunu daxil edin..." />
          </div>

          <div className="flex flex-col md:col-span-2">
            <label className="pb-2">
              İdeya mətni
              <span className="text-red-500 ml-1">*</span>
            </label>
            <TextArea
              name="text"
              className="h-24"
              placeholder="Mətni daxil edin..."
              errorMsgClassName="block"
              onChange={(val) => {
                methods.setValue("text", val);
                methods.trigger("text");
              }}
            />
            <span className="text-14px400 text-gray-600 pt-1.5">
              Mətn ən çox 750 simvol ola bilər
            </span>
          </div>

          <div className="flex flex-col md:col-span-2">
            <MultipleFileUpload name="appealFiles"
              onChange={() => {
                methods.trigger("appealFiles")
              }
              } />
          </div>

          <div className="flex flex-col md:col-span-2">
            <CriteriaSection
              name="criterions"
              data={criterions || []}
            />
          </div>

          <Button
            type="submit"
            className={`flex md:col-span-2 text-18px600 border-none bg-blue-500 text-white cursor-not-allowed"
              }`}
          // className={`flex md:col-span-2 text-18px600 border-none ${isFormValid ? "bg-blue-500 text-white" : "bg-gray-300 text-gray-500 cursor-not-allowed"
          //   }`}
          // disabled={!isFormValid}
          >
            Göndər
            {/* <SendIcon stroke={isFormValid ? "#fff" : "#697586"} /> */}
            <SendIcon stroke="#fff" />
          </Button>
          <div className="w-120">
            <Modal
              visible={
                modal.isOpen &&
                modal.type !== null &&
                modalVisibleTypes.includes(modal.type)
              }
              setVisible={(val) =>
                dispatch(setModal({ ...modal, isOpen: val }))
              }
              dialogClassName="rounded-3xl bg-white"
              backgroundClassName="bg-modalBackground backdrop-blur-lg"
              hasClose={true}
            >
              {checkModalInside()}
            </Modal>
          </div>
        </Form>
      </div>
    </div>
  );
};

export default SendRequestForm;

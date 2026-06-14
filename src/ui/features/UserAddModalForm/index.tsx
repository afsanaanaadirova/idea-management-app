import Form from "@/ui/shared/Form";
import UserAddModalFormVM from "./user_add_modal_form.vm";
import Input from "@/ui/shared/Input-v1";
import Select from "@/ui/shared/Select";
import Button from "@/ui/shared/Button";
import { ButtonVariantsEnum } from "@/data/enum/button_variants.enum";
import { CheckIcon } from "@/data/assets/vectors";

const UserAddModalForm = () => {
  const { methods, onSubmit, handleClose,userCreate ,organisations,roles} = UserAddModalFormVM();
  return (
    <Form
      methods={methods}
      onSubmit={onSubmit}
      className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 px-8 py-6 pt-8"
    >
      <div className="flex flex-col">
        <label className="pb-2">
          FIN<span className="text-red-500 ml-1">*</span>
        </label>
        <Input
          name="pin"
          label="FIN daxil edin"
          onChange={(val) => console.log(val)}
        />
      </div>
      <div className="flex flex-col">
        <label className="pb-2">
          Ad<span className="text-red-500 ml-1">*</span>
        </label>
        <Input name="name" label="Ad daxil edin" />
      </div>
      <div className="flex flex-col">
        <label className="pb-2">
          Soyad<span className="text-red-500 ml-1">*</span>
        </label>
        <Input name="surname" label="Soyadı daxil edin" />
      </div>
      <div className="flex flex-col">
        <label className="pb-2">
          Ata adı<span className="text-red-500 ml-1">*</span>
        </label>
        <Input name="patronymic" label="Ata adı daxil edin" />
      </div>

      <div className="flex flex-col md:col-span-2">
        <label className="pb-2 flex">
          Qurum<span className="text-red-500 ml-1">*</span>
        </label>
        <Select
          name="organisationId"
          placeholder="Qurum seçin..."
          data={organisations.data ?? []}
          labelClassname="text-gray-400"
          buttonClassname="rounded-2xl border-gray-200"
        />
      </div>
      <div className="flex flex-col md:col-span-2">
        <label className="pb-2">
          Rolu seçin<span className="text-red-500 ml-1">*</span>
        </label>
        <Select
          name="roleIds"
          multiple
          placeholder="Rolu seçin"
          data={roles ?? []}
          labelClassname="text-gray-400"
          buttonClassname="rounded-2xl border-gray-200"
        />
      </div>
      <div className="flex md:col-span-2">
        <div className="flex justify-between gap-3 w-full">
          <Button
            onClick={() => handleClose()}
            className="text-18px600"
            variant={ButtonVariantsEnum.FILLED_GRAY}
          >
            Bağla
          </Button>
          <Button
            isLoading={userCreate.isPending}
            variant={
              methods.formState.isValid
                ? ButtonVariantsEnum.FILLED
                : ButtonVariantsEnum.DISABLED
            }
            className="border-none text-18px600 text-gray-500"
          >
            Təsdiq et <CheckIcon />
          </Button>
        </div>
      </div>
    </Form>
  );
};

export default UserAddModalForm;

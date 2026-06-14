import { CheckIcon } from "@/data/assets/vectors";
import Button from "@/ui/shared/Button";
import Form from "@/ui/shared/Form";
import Select from "@/ui/shared/Select";
import PermissionPanelFormVM from "./permission_panel_form.vm";
import { SelectOptionVariantEnum } from "@/ui/shared/Select/select.enum";
import { ButtonVariantsEnum } from "@/data/enum/button_variants.enum";

const PermissionPanelForm = ({ userId, setOpen }: { userId: number; setOpen: (open: boolean) => void }) => {
    const { methods, onSubmit, organisations, roles } = PermissionPanelFormVM({ userId });
    return (
        <div className="pt-10">
            <h4 className="text-24px600 text-gray-800 pb-4">Rol</h4>
            <Form methods={methods} onSubmit={onSubmit} className=" flex flex-col justify-between min-h-screen ">
                <div className="flex gap-x-4 mb-3 items-center">
                    <div className="w-full">
                        <label className="text-14px500">
                            Qurum
                        </label>
                        <Select
                            name="organisationId"
                            data={organisations.data ?? []}
                            className="flex-11/12 pt-2"
                        />
                    </div>
                   <div className="w-full">
                        <label className="text-14px500">
                            Rol
                        </label>
                        <Select
                            name="roleIds"
                            multiple
                            variant={SelectOptionVariantEnum.CHECKBOX}
                            data={roles || []}
                            className="grow pt-2"
                        />
                    </div>

                </div>
                <div className="flex gap-x-2 justify-end p-4 bg-white sticky bottom-0 ">
                    <Button
                        type="button"
                        variant={ButtonVariantsEnum.FILLED_LIGHT}
                        onClick={() => setOpen(false)}
                        className="cursor-pointer rounded-2xl p-4 grow-0 w-[168px]"
                    >
                        Bağla
                    </Button>
                    <Button
                        variant={ButtonVariantsEnum.FILLED}
                        className="cursor-pointer rounded-2xl p-4 grow-0 w-[168px]"
                    >
                        Təsdiq et <CheckIcon />
                    </Button>
                </div>
            </Form>
        </div>
    );
};

export default PermissionPanelForm;

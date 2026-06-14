import ChangeRoleModalVM from "./change_role_modal.vm";
import { ButtonVariantsEnum } from '@/data/enum/button_variants.enum';
import Button from '@/ui/shared/Button';
import { CheckIcon } from '@/data/assets/vectors';
import Select from '@/ui/shared/Select';
import Form from '@/ui/shared/Form';

const ChangeRoleModal = () => {
    const { handleClose, modal, data, methods, onSubmit, isLoading } = ChangeRoleModalVM();
    return (
        <div className="w-full rounded-3xl flex flex-col gap-8 relative z-8 p-8 ">
            <h1 className="text-gray-900 text-24px600">Rolu dəyiş</h1>
            <Form methods={methods} onSubmit={onSubmit} className="flex flex-col gap-4">
                <Select
                    name="role"
                    data={data || []}
                />
                <div className="flex justify-between gap-3 w-full">
                    <Button type="button" onClick={() => handleClose()} className="text-18px600" variant={ButtonVariantsEnum.FILLED_GRAY}>
                        Bağla
                    </Button>
                    <Button
                        className="text-18px600"
                        isLoading={isLoading}
                        variant={ButtonVariantsEnum.FILLED}>
                        {modal.buttonText ? modal.buttonText : (
                            <>
                                Təsdiq et <CheckIcon />
                            </>
                        )}
                    </Button>
                </div>
            </Form>

        </div>
    )
}

export default ChangeRoleModal
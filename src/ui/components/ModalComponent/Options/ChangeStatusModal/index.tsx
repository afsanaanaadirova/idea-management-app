import ChangeStatusModalVM from './changeStatus.vm';
import { ButtonVariantsEnum } from '@/data/enum/button_variants.enum';
import Button from '@/ui/shared/Button';
import { CheckIcon } from '@/data/assets/vectors';
import Select from '@/ui/shared/Select';
import Form from '@/ui/shared/Form';
import TextArea from '@/ui/shared/Textarea';

function ChangeStatusModal({ props }: { props?: { roleId?: number, statusId?: number } }) {
    const { handleClose, modal, methods, onSubmitStatus,appealClaims } = ChangeStatusModalVM(props);
    return (
        <div className="w-full rounded-3xl flex flex-col gap-8 relative z-8 p-8">
            <h4 className="text-gray-900 text-24px600">Statusu dəyişdir</h4>
            <Form methods={methods} onSubmit={onSubmitStatus} className="flex flex-col gap-4">
                <Select
                    name="status"
                    placeholder="Seç..."
                    data={appealClaims ?? []}
                />
                <div className="flex flex-col md:col-span-2">
                    <label className="pb-2">
                        Status mətni
                        <span className="text-red-500 ml-1">*</span>
                    </label>
                    <TextArea
                        name="text"
                        errorMsgClassName=" pt-1 block"
                        placeholder="Mətni daxil edin..."
                        onChange={(val) => {
                            methods.setValue("text", val);
                            methods.trigger("text");
                        }}
                    />
                    <span className="text-14px400 text-gray-600 pt-1.5">
                        Mətn ən çox 300 simvol ola bilər
                    </span>
                </div>
                <div className="flex justify-between gap-3 w-full">
                    <Button type="button" onClick={() => handleClose()} className="text-18px600" variant={ButtonVariantsEnum.FILLED_GRAY}>
                        Bağla
                    </Button>
                    <Button
                        type="submit"
                        className="text-18px600"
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

export default ChangeStatusModal
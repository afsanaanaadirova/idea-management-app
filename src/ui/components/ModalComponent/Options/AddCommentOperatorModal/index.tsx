import Form from '@/ui/shared/Form'
import TextArea from '@/ui/shared/Textarea'
import Button from '@/ui/shared/Button';
import { ButtonVariantsEnum } from '@/data/enum/button_variants.enum';
import { CheckIcon } from '@/data/assets/vectors';
import AddCommentOperatorModalVM from './AddCommentOperatorModal.vm';

function AddCommentOperatorModal({ props }: { props?: { appealId?: number,parentId?:number } }) {
    const {
        methods,
        onSubmit,
        modal,
        handleClose,
        isSubmitDisabled,
    } = AddCommentOperatorModalVM(props);
    return (
        <div className='w-full rounded-3xl flex flex-col justify-center gap-6 items-center relative z-8 py-6 px-8'>
            <Form methods={methods} onSubmit={onSubmit} className='w-full flex flex-col gap-4'>
                <div className='w-fullflex flex-col gap-2'>
                    <label>Rəyiniz</label>
                    <TextArea name='comment' placeholder='Add feedback' className='w-full h-40 resize-none text-16px400' />
                </div>

                <div className="flex justify-between gap-3 w-full mt-4">
                    <Button type="button" onClick={() => handleClose()} className="text-18px600" variant={ButtonVariantsEnum.FILLED_GRAY}>
                        Bağla
                    </Button>
                    <Button
                        type="submit"
                        className={` ${isSubmitDisabled ? 'text-gray-500bg-gray-300 hover:bg-gray-300 ' : ''} text-18px600`}
                        variant={isSubmitDisabled ? ButtonVariantsEnum.EMPTY : ButtonVariantsEnum.FILLED}
                        disabled={isSubmitDisabled}
                    >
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

export default AddCommentOperatorModal
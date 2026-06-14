import Form from '@/ui/shared/Form'
import StarRating from '@/ui/shared/StarRating'
import TextArea from '@/ui/shared/Textarea'
import AddCommentModalVM from './AddCommentLeaderModal.vm';
import Button from '@/ui/shared/Button';
import { ButtonVariantsEnum } from '@/data/enum/button_variants.enum';
import { CheckIcon } from '@/data/assets/vectors';

function AddCommentLeaderModal({ props }: { props?: { parentId?: number, appealId?: number } }) {
    const {
        methods,
        onSubmit,
        modal,
        handleClose,
        isSubmitDisabled,
        isLoading,
        mark,
        parentId
    } = AddCommentModalVM(props);

    return (
        <div className='w-full rounded-3xl flex flex-col justify-center gap-6 items-center relative z-8 pt-12 pb-6 px-8'>
            <Form methods={methods} onSubmit={onSubmit} className='w-full flex flex-col gap-4'>
                <h1 className='text-gray-900 text-24px600 text-center leading-8'>İdeyanı dəyərləndirin və rəyinizi bildirin.<br />Fikriniz ideyanın inkişafına töhfə verir.</h1>
                {/* Rating Section */}
                {!parentId &&
                    <div className='flex flex-col justify-center gap-4 items-center'>
                        <StarRating
                            value={mark}
                            readOnly={false}
                            starSize={12}
                            className="text-gray-950 mx-auto"
                            onChange={(value) => {
                                methods.setValue('mark', value, { shouldValidate: true });
                            }}
                        />
                        <p className='text-gray-900 text-16px400 text-center'>İdeyanı necə qiymətləndirirsiniz ?</p>
                    </div>
                }

                <div className='w-full mt-8 flex flex-col gap-2'>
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
                        isLoading={isLoading}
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

export default AddCommentLeaderModal
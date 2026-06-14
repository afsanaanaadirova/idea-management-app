import { ButtonVariantsEnum } from '@/data/enum/button_variants.enum'
import Button from '@/ui/shared/Button'
import EditCommentVM from './edit_comment.vm';
import { EditCommentIcon, MoreOptionsIcon } from '@/data/assets/vectors';

function EditComment() {
    const { visibleEdit, setVisibleEdit } = EditCommentVM();

    return (
        <div className='relative'>
            <Button variant={ButtonVariantsEnum.EMPTY}
                onClick={() => setVisibleEdit(!visibleEdit)}
                className="w-9 h-9 p-0 border-0 bg-transparent">
                <MoreOptionsIcon />
            </Button>

            <div className={`bg-white hover:bg-gray-50 transition-all duration-300 cursor-pointer border border-gray-100 rounded-lg w-47 p-3 flex justify-center items-center gap-3 absolute top-10 right-0 ${visibleEdit ? 'block' : 'hidden'}`}>
                <EditCommentIcon className='shrink-0' />
                <p className='text-14px500 text-gray-800 shrink-0'>Yenidən dəyərləndir</p>
            </div>
        </div>
    )
}

export default EditComment
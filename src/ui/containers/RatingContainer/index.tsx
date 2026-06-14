import Accordion from '@/ui/shared/Accordion';
import StarRating from '@/ui/shared/StarRating';
import { ChevronDown } from '@/data/assets/vectors';
import Button from '@/ui/shared/Button';
import { ButtonVariantsEnum } from '@/data/enum/button_variants.enum';
import Comment from '@/ui/components/Comment';
import { RatingContainerProps } from './rating_container.type';
import RatingContainerVM from './rating_container.vm';
import { setModal } from '@/app/store/modalSlice';
import { mapCommentsToNested } from '@/data/utils/mapCommentsToNested';

function RatingContainer({ totalRating = 0, comments = [], ideaStatus }: RatingContainerProps) {
    const { dispatch, modalType, canWriteComment } = RatingContainerVM(ideaStatus);

    const nestedComments = comments ? mapCommentsToNested(comments) : [];

    return (
        <Accordion
            className='p-0'
            accordionButton={(open) =>
                <div className={`text-20px600 mx-auto bg-gray-50 p-6 w-full flex justify-between items-center cursor-pointer ${open ? 'rounded-t-2xl' : 'rounded-2xl'}`}>
                    <div className='flex items-center gap-2'>
                        <p className='text-20px600 text-gray-800'>Qiymətləndirmə </p>
                        <StarRating
                            value={totalRating}
                            readOnly={true}
                            starSize={6}
                            className="text-gray-950"
                        />
                        <p className='text-16px500 text-gray-600 opacity-50'>({Number(totalRating.toFixed(1))})</p>
                    </div>
                    <ChevronDown className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
                </div>}
            children={
                <div className='flex flex-col gap-4 p-6 rounded-b-2xl bg-gray-50'>
                    <div className='flex justify-between items-center'>
                        <p className='text-30px600 text-gray-800'>Bütün Rəylər</p>
                        {canWriteComment &&
                            <Button variant={ButtonVariantsEnum.FILLED_BLACK}
                                className="text-15px600! w-28 h-9 rounded-md p-0 text-white"
                                onClick={() => dispatch(setModal({ isOpen: true, type: modalType, value: {} }))}
                            >Şərh yaz +</Button>
                        }
                    </div>

                    {nestedComments && nestedComments.length > 0 ? (
                        nestedComments.map((comment, index) => (
                            <Comment
                                key={index}
                                id={comment.id}
                                userId={comment.userId}
                                author={comment.author}
                                roleId={comment.roleId}
                                text={comment.comment}
                                date={comment.createdAt}
                                nestedComments={comment.nestedComments}
                                rating={comment.mark}
                                className="mt-4"
                            />
                        ))
                    ) : (
                        <p className='text-16px500 text-gray-600 opacity-50'>Daxil edilmiş rəy yoxdur.</p>
                    )}
                </div>}
        />
    );
}

export default RatingContainer;

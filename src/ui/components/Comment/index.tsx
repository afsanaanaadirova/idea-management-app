import { ButtonVariantsEnum } from '@/data/enum/button_variants.enum';
import Button from '@/ui/shared/Button';
import CommentVM from './comment.vm';
import { EditCommentIcon, MoreOptionsIcon } from '@/data/assets/vectors';
import StarRating from '@/ui/shared/StarRating';
import { CommentProps } from './comment.type';
import { cn } from '@/app/utils/cn';
import { setModal } from '@/app/store/modalSlice';
import { ModalTypeEnum } from '@/data/enum/modal_type.enum';
import { ActorTypeMap } from '@/data/utils/actorFormatter';
import { ActorTypeEnum } from '@/data/enum/actor_type.enum';

function Comment({
    id: commentId,
    userId,
    author,
    text,
    date,
    rating,
    roleId,
    nestedComments,
    className
}: CommentProps) {
    const { visibleEdit, setVisibleEdit, dispatch, getContainerClass, hasRating, hasNestedComments, canEdit } = CommentVM({ rating, userId, nestedComments });

    return (
        <div className={cn(getContainerClass(), className)}>
            {hasRating && hasNestedComments && rating !== null ? (
                // Layout for comment with rating and nested comments
                <div className='flex flex-col justify-center gap-6'>
                    <div className='flex flex-col gap-2'>
                        <div className='flex justify-between items-center'>
                            <div className='flex items-center gap-2'>
                                <StarRating
                                    value={rating}
                                    readOnly={true}
                                    starSize={6}
                                    className="text-gray-950"
                                />
                                <p className='text-16px500 text-gray-600 opacity-50'>({rating})</p>
                            </div>
                            {canEdit && (
                                <div className='relative'>
                                    <Button
                                        variant={ButtonVariantsEnum.EMPTY}
                                        onClick={() => setVisibleEdit(!visibleEdit)}
                                        className="w-9 h-9 p-0 border-0 bg-transparent"
                                    >
                                        <MoreOptionsIcon />
                                    </Button>

                                    <Button
                                        variant={ButtonVariantsEnum.EMPTY}
                                        className={`bg-white hover:bg-gray-50 transition-all duration-300 cursor-pointer border border-gray-100 rounded-lg w-47 h-11 p-3 flex justify-center items-center gap-3 absolute top-10 right-0 z-10 ${visibleEdit ? 'flex' : 'hidden'
                                            }`}
                                        onClick={() => {
                                            setVisibleEdit(!visibleEdit);
                                            dispatch(setModal({ type: ModalTypeEnum.RE_EVALUATE_COMMENT, isOpen: true, value: commentId }));
                                        }}
                                    >
                                        <EditCommentIcon className='shrink-0' />
                                        <p className='text-14px500 text-gray-800 shrink-0'>Yenidən dəyərləndir</p>
                                    </Button>
                                </div>
                            )}
                        </div>
                        <div className='flex flex-col gap-1'>
                            <h3 className='text-20px600 text-gray-800 mt-1'>{author}</h3>

                            <p className='text-gray-500 text-14px500'>• {ActorTypeMap[Number(roleId) as ActorTypeEnum]}</p>
                        </div>
                        <p className='text-16px400 text-gray-500'>"{text}"</p>
                        <span className='text-12px500 text-gray-700'>{date}</span>
                    </div>

                    <div className='flex flex-col gap-6'>
                        {nestedComments?.map((nestedComment, index) => (
                            <div
                                key={nestedComment.id || index}
                                className='flex flex-col gap-2 bg-gray-50 rounded-2xl p-4'
                            >
                                <p className='text-16px400 text-gray-500'>"{nestedComment.text}"</p>
                                <span className='text-12px500 text-gray-700'>{nestedComment.date}</span>
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                // Layout for single comment (with or without rating)
                <div className='flex flex-col justify-center gap-2'>
                    {/* Rating and Edit Button Section (only if has rating) */}
                    {hasRating && rating !== null && (
                        <div className='flex justify-between items-center'>
                            <div className='flex items-center gap-2'>
                                <StarRating
                                    value={rating}
                                    readOnly={true}
                                    starSize={6}
                                    className="text-gray-950"
                                />
                                <p className='text-16px500 text-gray-600 opacity-50'>({rating})</p>
                            </div>
                            {canEdit && (
                                <div className='relative'>
                                    <Button
                                        variant={ButtonVariantsEnum.EMPTY}
                                        onClick={() => setVisibleEdit(!visibleEdit)}
                                        className="w-9 h-9 p-0 border-0 bg-transparent"
                                    >
                                        <MoreOptionsIcon />
                                    </Button>

                                    <Button
                                        variant={ButtonVariantsEnum.EMPTY}
                                        className={`bg-white hover:bg-gray-50 transition-all duration-300 cursor-pointer border border-gray-100 rounded-lg w-47 h-11 p-3 flex justify-center items-center gap-3 absolute top-10 right-0 z-10 ${visibleEdit ? 'flex' : 'hidden'
                                            }`}
                                        onClick={() => {
                                            setVisibleEdit(!visibleEdit);
                                            dispatch(setModal({ type: ModalTypeEnum.RE_EVALUATE_COMMENT, isOpen: true, value: commentId }));
                                        }}
                                    >
                                        <EditCommentIcon className='shrink-0' />
                                        <p className='text-14px500 text-gray-800 shrink-0'>Yenidən dəyərləndir</p>
                                    </Button>
                                </div>
                            )}
                        </div>
                    )}
                    {/* operator can see  */}

                    <div className='flex flex-col justify-center gap-6'>
                        <div className='flex flex-col gap-2'>
                            {/* Author Name */}
                            <div className='flex flex-col gap-1'>
                                <h3 className='text-20px600 text-gray-800 mt-1'>{author}</h3>

                                <p className='text-gray-500 text-14px500'>• {ActorTypeMap[Number(roleId) as ActorTypeEnum]}</p>
                            </div>

                            {/* Comment Text */}
                            <p className='text-16px400 text-gray-500'>"{text}"</p>

                            {/* Date */}
                            <span className='text-12px500 text-gray-700'>{date}</span>
                        </div>

                        <div className='flex flex-col gap-6'>
                            {nestedComments?.map((nestedComment, index) => (
                                <div
                                    key={nestedComment.id || index}
                                    className='flex flex-col gap-2 bg-gray-50 rounded-2xl p-4'
                                >
                                    <p className='text-16px400 text-gray-500'>{nestedComment.text}</p>
                                    <span className='text-12px500 text-gray-700'>{nestedComment.date}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Comment;


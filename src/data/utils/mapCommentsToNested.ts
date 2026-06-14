import { CommentData } from "@/ui/containers/RatingContainer/rating_container.type";
import { formatDate } from "./dateFormatter";

export const mapCommentsToNested = (comments: CommentData[]) => {
  const map = new Map<number, any>();
  const roots: any[] = [];

  // 1. hamısını map-ə yığırıq
  comments.forEach((comment) => {
    map.set(comment.id, {
      ...comment,
      text: comment.comment,
      date: formatDate(comment.createdAt),
      rating: comment.mark,
      nestedComments: []
    });
  });

  // 2. parent-child əlaqəsini qururuq
  comments.forEach((comment) => {
    if (comment.parentId) {
      const parent = map.get(comment.parentId);
      if (parent) {
        parent.nestedComments.push({
          id: comment.id,
          text: comment.comment,
          date: comment.createdAt
        });
      }
    } else {
      roots.push(map.get(comment.id));
    }
  });

  return roots;
};

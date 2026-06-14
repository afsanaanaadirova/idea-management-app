import { useAppSelector } from "@/app/hooks/useRedux";

export type RatingIdeaModel = {
    id: number;
    createdAt: string;
    organisationName: string;
    topic: string;
}

const RatingTableModalVM = () => {
     const modal = useAppSelector((state) => state.modal);
  
    return { modal }
}

export default RatingTableModalVM
import { cn } from "@/app/utils/cn";
import { TitleType } from "./title.type";

export const Title = ({ children, className }: TitleType) => {
    return (
        <div className={cn("px-4 flex items-center", className)}>{children}</div>
    );
};

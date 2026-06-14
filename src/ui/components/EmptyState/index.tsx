import Button from "@/ui/shared/Button";
import { PermitNoResults,PermitPlus } from "@/data/assets/vectors";
import { EmptyStateType } from "./empty_state.type";
import { ButtonVariantsEnum } from "@/data/enum/button_variants.enum";

const EmptyState = ({
    emptyStateTitle,
    emptyStateButtonTitle,
    onClick
}: EmptyStateType) => {
    return (
        <div className="max-h-[calc(100vh-112px)] flex items-center justify-center h-screen">
            <div className="flex flex-col items-center justify-center h-full text-center p-6">
                <PermitNoResults />
                <p className="text-gray-700 text-lg mb-4 text-24px500">{emptyStateTitle}</p>
                <Button variant={ButtonVariantsEnum.FILLED} className="text-white text-18px600 rounded-2xl cursor-pointer" onClick={onClick}>
                    {emptyStateButtonTitle}
                    <PermitPlus className="w-6 h-6 pl-1.5" />
                </Button>
            </div>
        </div>
    );
};

export default EmptyState;

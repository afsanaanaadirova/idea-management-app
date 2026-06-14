import { ArrowIcon } from "@/data/assets/vectors"
import { BottomPanelEnum } from "@/data/enum/bottom_panel.enum"
import { ButtonVariantsEnum } from "@/data/enum/button_variants.enum"
import Button from "@/ui/shared/Button"
import { useNavigate } from "react-router-dom"
import { BottomDataType } from "./bottom_panel.type"

export const BottomPanel = ({ data, children }: BottomDataType) => {
    const navigate = useNavigate();

    const buttons = [
        {
            key: BottomPanelEnum.EDIT,
            element: (
                <Button
                    type="button"
                    className="w-60 cursor-pointer bg-warning-100 hover:bg-warning-200 text-warning-600!"
                >
                    Redaktə et
                </Button>
            ),
        },
        {
            key: BottomPanelEnum.CHANGE_STATUS,
            element: (
                <Button
                    type="button"
                    className="w-60 cursor-pointer bg-blue-50 hover:bg-blue-200 text-blue-600!"
                >
                    Statusunu dəyiş
                </Button>
            ),
        },
    ];

    return (
        <div className="fixed z-20 bottom-0 w-[calc(100%-var(--sidebar-width))] h-26 bg-white py-6 shadow-2xl shadow-gray-500 duration-200">
            {!children ?
                <div className="flex gap-3">
                    <Button
                        variant={ButtonVariantsEnum.FILLED_GRAY}
                        type="button"
                        className="w-60 cursor-pointer"
                        onClick={() => navigate(-1)}
                    >
                        <ArrowIcon />
                        Geriyə
                    </Button>
                    {data?.map((b) => {
                        const btn = buttons.find((item) => item.key === b.id);
                        return btn ? <div key={btn.key}>{btn.element}</div> : null;
                    })}
                </div>
                :
                <div>
                    {children}
                </div>
            }

        </div >
    );

}
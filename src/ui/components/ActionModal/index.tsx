import { ButtonVariantsEnum } from "@/data/enum/button_variants.enum";
import Button from "@/ui/shared/Button";
import { ModalsFactory } from "./modals.factory";
import { ActionModalType } from "./action_modal.type";

export default function ActionModal({ onClose, modal, onClick }: ActionModalType) {
    const { renderModals } = ModalsFactory();

    return (
        <div className="w-120 h-112 rounded-3xl flex flex-col items-center relative overflow-hidden">
            <div className="w-full absolute -top-9">
                {renderModals(modal)?.icon}
            </div>
            <div className="relative flex flex-col justify-center items-center top-60 z-4 bg-white">
                <h2 className="text-24px600">{renderModals(modal)?.title}</h2>
                <p className="text-16px400 text-center text-gray-500">{renderModals(modal)?.description}</p>
                <div className="flex gap-3 mt-12">
                    <Button
                        variant={ButtonVariantsEnum.FILLED_GRAY}
                        name="close"
                        className="w-50 h-14 rounded-2xl text-gray-950 text-18px600 cursor-pointer"
                        onClick={() => { onClose() }}
                    >Bağla</Button>
                    <Button
                        variant={renderModals(modal)?.enum}
                        name="confirm"
                        onClick={onClick}
                        className="w-50 h-14 rounded-2xl text-white text-18px600 cursor-pointer"
                    >{renderModals(modal)?.button}</Button>
                </div>
            </div>
        </div>
    )
}


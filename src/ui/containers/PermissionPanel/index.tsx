import { ActiveIcon, ChevronRight, DeActiveIcon } from "@/data/assets/vectors";
import Button from "@/ui/shared/Button";
import Card from "@/ui/components/Card";
import PermissionPanelVM from "./permission_panel.vm";
import { PermissionPanelType } from "./permission_panel.type";
import PermissionPanelForm from "@/ui/features/PermissionPanelForm";
import { ButtonVariantsEnum } from "@/data/enum/button_variants.enum";
import Loading from "@/ui/shared/Loading";


const PermissionPanel = ({ open, setOpen, userId }: PermissionPanelType) => {
    const { dataTitle, isActive, handleToggle, user, data, isLoading, userGetByIdPending } = PermissionPanelVM({ userId });

    const statusStyles = {
        variant: isActive ? ButtonVariantsEnum.OUTLINED_ERROR : ButtonVariantsEnum.FILLED_GREEN,
        text: isActive ? "Deaktiv et" : "Aktiv et",
        icon: isActive ? <DeActiveIcon /> : <ActiveIcon />,
        className: isActive
            ? "border-error-600 bg-error-100 text-error-600"
            : "border-success-600 bg-success-100 !text-success-600"
    };
    return (
        <div className="relative">
            {open && (
                <div
                    className="fixed inset-0 bg-black/40 z-40"
                    onClick={() => setOpen(false)}
                />
            )}

            <div
                className={`fixed top-0 right-0 h-full max-w-full w-[761px] bg-white shadow-lg z-50
    transform transition-transform duration-300 ease-in-out ${open ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                <button
                    onClick={() => setOpen(false)}
                    className={`absolute top-1/2  ${open && "left-[-10%]"
                        } -translate-y-1/2 rounded-full bg-white w-14 h-14 flex items-center justify-center cursor-pointer z-50`}
                >
                    <ChevronRight />
                </button>
                {userGetByIdPending ? <Loading /> :
                    <div className="overflow-y-scroll h-full p-8">
                        <div className="flex justify-between items-center">
                            <div className="flex items-center gap-x-3">
                                <div>
                                    <h4 className="text-18px700 text-gray-800">{user?.data.fullName}</h4>
                                </div>
                            </div>
                            <Button
                                isLoading={isLoading}
                                variant={statusStyles.variant}
                                className={`w-36 p-0 flex items-center justify-center gap-2 ${statusStyles.className}`}
                                onClick={handleToggle}
                            >
                                {statusStyles.text}
                                {statusStyles.icon}
                            </Button>
                        </div>
                        <div className="pt-10">
                            {data && <Card dataTitle={dataTitle} cardData={data} />}
                        </div>
                        <PermissionPanelForm setOpen={setOpen} userId={userId} />
                    </div>
                }
            </div>
        </div>

    );
};

export default PermissionPanel;

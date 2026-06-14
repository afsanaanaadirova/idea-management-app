import { usersGetApi } from "@/app/entities/user/api/userGet.api";
import { UserGetModel } from "@/app/entities/user/models/user_get.model";
import { useAppDispatch, useAppSelector } from "@/app/hooks/useRedux";
import { EditSquare } from "@/data/assets/vectors";
import { ButtonVariantsEnum } from "@/data/enum/button_variants.enum";
import Button from "@/ui/shared/Button";
import { TableHeaderType } from "@/ui/shared/CustomTable";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";


const UsersTreeTableVM = ({ setUserId }: any) => {
    const [searchParams, setSearchParams] = useSearchParams();
    const modal = useAppSelector((state) => state.modal);
    const dispatch = useAppDispatch();
    const { data,isLoading } = usersGetApi("?" + new URLSearchParams(searchParams).toString())

    const [open, setOpen] = useState(false);

    const [selectedOption, setSelectedOption] = useState<{
        id: number;
        name: string;
    }>({
        id: 1,
        name: "Hamısı",
    });
    useEffect(() => {
        if (open) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }

        return () => {
            document.body.style.overflow = "auto";
        };
    }, [open]);

    const headData: TableHeaderType<UserGetModel>[] = [
        {
            id: 1,
            name: "İşçinin adı və rolları",
            className: "text-12px600 text-gray-600 w-[423px]",
            key: ["fullName"],
            render: (row) => (
                <div className="flex flex-col">
                    <h4 className="text-14px500 text-gray-900 leading-5">{row.fullName}</h4>
                    <p className="text-12px400 text-gray-500 leading-[18px]">
                        {row.roles?.map((item) => item.roleName).join(", ")}
                    </p>
                </div>
            ),
        },
        {
            id: 2,
            name: "Status",
            className: "text-12px600 text-gray-600 w-[152px] text-center",
            key: ["active"],
            render: (row) => (
                <div className="flex justify-center">
                    <Button className={`text-12px700! h-[26px] w-[120px] rounded-md ${row.active ? "text-success-600 bg-success-50" : "text-error-600 bg-error-50"}`}>{row.active ? "Aktiv" : "Deaktiv"}</Button>
                </div>
            ),
        },
        {
            id: 3,
            name: "Rol",
            className: "w-[93px]  text-center",
            key: ["roles"],
            render: (row) => {
                return (
                    <div className="flex justify-center">
                        <Button
                            className="w-9 h-9 p-0 border-none rounded-lg transition-transform duration-200 cursor-pointer! bg-blue-50"
                            variant={ButtonVariantsEnum.EMPTY}
                            onClick={() => {
                                setOpen(true);
                                setUserId(row.id)
                                console.log('first', row.id);
                            }}
                        >
                            <EditSquare />
                        </Button>
                    </div >
                );
            },
        },
    ];
    const STATUS_MAP: Record<number, string | null> = {
        1: null,
        2: "true",
        3: "false"
    };
    return {
        headData,
        data,
        open,
        setOpen,
        searchParams,
        setSearchParams,
        selectedOption,
        setSelectedOption,
        modal,
        dispatch,
        STATUS_MAP,
        isLoading
    };
};

export default UsersTreeTableVM;

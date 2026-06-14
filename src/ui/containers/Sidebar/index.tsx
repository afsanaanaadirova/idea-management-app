
import { IoIosArrowBack } from "react-icons/io";
import "./style.css";
import { SidebarVM } from "./sidebar.vm";
import {
    AzConLogoText,
    AzConLogoIcon
} from "@/data/assets/vectors";

const Sidebar = () => {
    const { data, treeSidebar, setOpenMenus, checked, setChecked } = SidebarVM()
    return (
        <>
            <input id="sidebar" onChange={() => {
                if (checked) {
                    setOpenMenus({});
                }
                setChecked(prev => !prev)
            }} checked={checked} className="hidden peer [&:not(:checked)~*]:[--sidebar-width:80px]" type="checkbox" />
            <div className="w-20 peer-checked:w-(--sidebar-width) duration-200" />
            <div className="fixed [&>div>label>*]:rotate-180 peer-checked:[&>div>label>*]:rotate-0 peer-checked:[&>div]:w-(--sidebar-width) peer-checked:[&_.label]:block peer-checked:[&_.logout]:block peer-checked:[&_.treeChild]:block ">
                <div className="relative py-6 h-screen top-0 left-0 w-20 bg-blue-900 duration-200 peer-checked:w-(--sidebar-width)">
                    <label
                        className="cursor-pointer absolute bottom-8 -translate-y-1/2 h-[66px] right-0 w-5 bg-blue-500 rounded-tl-[18px] rounded-bl-[18px] flex justify-center items-center"
                        htmlFor="sidebar"
                    >
                        <IoIosArrowBack className="text-white duration-200" />
                    </label>
                    <div className={`${checked ? "px-5" : "px-4"} h-[90px] pb-6 border-b border-blue-700`}>
                        {
                            checked ? <AzConLogoText /> : <AzConLogoIcon className="size-12" />
                        }
                    </div>

                    <div className="h-full flex flex-col gap-5 pt-4">
                        <div className="flex flex-col flex-1 gap-3 border-t-amber-600 px-5">
                            {treeSidebar(data)}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Sidebar;
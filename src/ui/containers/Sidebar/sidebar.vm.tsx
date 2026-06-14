import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { ChevronDown, PackageSearch, PieChartSVG, SaveDashboard } from "@/data/assets/vectors";
import { SidebarItem } from "./sidebar.type";
import { ActorTypeEnum } from "@/data/enum/actor_type.enum";
import { checkPermission } from "@/app/helpers/usePermission";

export const SidebarVM = () => {
    const location = useLocation();

    const data: SidebarItem[] = [
        {
            roles: [ActorTypeEnum.OPERATOR, ActorTypeEnum.APPROVER, ActorTypeEnum.LEADER],
            label: "İdeyalar",
            icon: <PackageSearch className="size-5 mr-3 text-white" />,
            href: "/ideas",
        },
        {
            roles: [ActorTypeEnum.LEADER, ActorTypeEnum.APPROVER],
            label: "Hesabatlar",
            icon: <PieChartSVG className="size-5 mr-3 text-white" />,
            href: "/reports",
        },
        {
            roles: [ActorTypeEnum.ADMIN],
            label: "Tənzimləmələr",
            icon: <SaveDashboard className="size-5 mr-3 text-white" />,
            href: "/adjustments",
        },
    ];


    const [openMenus, setOpenMenus] = useState<{ [key: string]: boolean }>({});
    const [checked, setChecked] = useState(true);
    const toggleMenu = (item: SidebarItem) => {
        if (item.children?.length) {
            setChecked(true);
        }
        setOpenMenus((prev) => ({
            ...prev,
            [item.href]: !prev[item.href],
        }));
    };


    const treeSidebar = (items: SidebarItem[]) => {
        return items.map((item) => {
            const hasActiveChild =
                item.children?.some(
                    (child) =>
                        location.pathname === child.href ||
                        location.pathname.startsWith(child.href)
                ) ?? false;

            const isParentActive = location.pathname.startsWith(item.href) && item.children?.length && item.children?.length > 0 || hasActiveChild;
            const hasPermission = checkPermission(item.roles ?? []);

            return (
                <div
                    key={item.href} // id yox, href unikal açar kimi
                    className="relative"
                >
                    {item.children && item.children.length > 0 ? (
                        <>
                            <div
                                onClick={() => toggleMenu(item)}
                                className={`${hasPermission ? "block" : "hidden"}  flex items-center justify-between gap-3 overflow-hidden hover:bg-blue-800 duration-200 rounded-xl cursor-pointer h-fit ${isParentActive ? "bg-blue-800" : ""
                                    }`}
                            >
                                <div
                                    className={`flex ${hasPermission ? "block" : "hidden"} items-center w-full h-12 ${checked ? "px-4" : "px-3"
                                        }`}
                                >
                                    <div className="shrink-0 flex justify-center items-center">
                                        {item.icon}
                                    </div>
                                    <p className="shrink-0 label hidden text-white text-14px500">
                                        {item.label}
                                    </p>
                                </div>
                                <ChevronDown className="mr-2 duration-200 text-white" />
                            </div>
                            <div
                                className={`ml-6 border-blue-800 border-l-2 pl-3 overflow-hidden transition-all duration-300 ${openMenus[item.href]
                                    ? "max-h-96 opacity-100 visible mt-2"
                                    : "max-h-0 opacity-0 py-0 invisible"
                                    }`}
                            >
                                {treeSidebar(item.children)}
                            </div>
                        </>
                    ) : (
                        <NavLink
                            target={item.target}
                            to={item.href}
                            className={({ isActive }) =>
                                `flex ${hasPermission ? "block" : "hidden"} relative items-center mb-3 hover:bg-blue-800 duration-200 rounded-xl w-full h-12 ${checked ? "px-4" : "px-3"
                                } ${isActive ? "bg-blue-700" : ""}`
                            }
                        >
                            {() => (
                                <>
                                    <div
                                        className={`shrink-0 flex justify-center items-center ${!item.icon && "hidden"
                                            }`}
                                    >
                                        {item.icon}
                                    </div>
                                    <p className="shrink-0 label hidden text-white text-14px500">
                                        {item.label}
                                    </p>
                                </>
                            )}
                        </NavLink>
                    )}
                </div>
            );
        });
    };

    return {
        data,
        treeSidebar,
        toggleMenu,
        setOpenMenus,
        checked,
        setChecked,
    };
};

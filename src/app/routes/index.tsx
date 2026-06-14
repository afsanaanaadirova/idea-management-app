import { RouteObject, useRoutes } from "react-router-dom";
import MainLayout from "@/ui/layout/MainLayout";
import AuthProtectedRoute from "./auth-protected-route";
import Ideas from "@/ui/containers/IdeasContainer/ideas_container";
import Login from "@/ui/pages/Login";
import IdeaDetail from "@/ui/pages/IdeaDetail";
import Reports from "@/ui/pages/Reports";
import Adjustments from "@/ui/pages/Adjustments";
import LoginSIMA from "@/ui/pages/LoginSIMA";
import HasPermission from "@/ui/shared/HasPermission";
import { ActorTypeEnum } from "@/data/enum/actor_type.enum";
import NotFound from "@/not-found";

const AppRoutes = () => {
    const routesConfig: RouteObject[] = [
        {
            element: <AuthProtectedRoute />,
            children: [
                {
                    element: <MainLayout />,
                    children: [
                        {
                            path: "/ideas",
                            element: <HasPermission types={[ActorTypeEnum.LEADER, ActorTypeEnum.OPERATOR, ActorTypeEnum.APPROVER]} >
                                <Ideas />,
                            </HasPermission>
                        },
                        {
                            path: "/ideas/:id",
                            element: <HasPermission types={[ActorTypeEnum.LEADER, ActorTypeEnum.OPERATOR, ActorTypeEnum.APPROVER]} >
                                <IdeaDetail />,
                            </HasPermission>,
                        },
                        {
                            path: "/adjustments",
                            element: <HasPermission types={[ActorTypeEnum.ADMIN]} >
                                <Adjustments />,
                            </HasPermission>,

                        },
                        {
                            path: "/reports",
                            element: <HasPermission types={[ActorTypeEnum.LEADER, ActorTypeEnum.APPROVER]} >
                                <Reports />,
                            </HasPermission>,

                        }
                    ],
                },
            ],
        },
        {
            path: "/",
            element: <Login />,

        },
        {
            path: "/login",
            element: <LoginSIMA />,

        },
        {
            path: "*",
            element: <NotFound />,
        },
    ];

    const routes = useRoutes(routesConfig);

    return routes;
};

export default AppRoutes;

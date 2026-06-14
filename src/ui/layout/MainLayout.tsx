import { Outlet } from "react-router-dom";
import Header from "@/ui/containers/Header";
import { Suspense } from "react";
import Sidebar from "../containers/Sidebar";

const MainLayout = () => {
   
    return (
        <div className="overflow-auto w-full flex items-stretch min-h-screen">
            <Sidebar />
            <div className="flex flex-col flex-1 overflow-hidden">
                <Header />
                <div className="flex-grow">
                    <Suspense
                        fallback={
                            <div className="min-h-screen flex items-center justify-center">
                                <h1>Loading...</h1>
                                {/* <Spinner /> */}
                            </div>
                        }
                    >
                        <Outlet />
                    </Suspense>
                </div>
            </div>
        </div>
    );
};

export default MainLayout;

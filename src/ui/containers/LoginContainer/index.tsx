import { toggleSidebarView } from "@/app/store/mobileScreenChange";
import { ArrowLeft, AzConLogoText } from "@/data/assets/vectors";
import LoginSidebar from "@/ui/containers/LoginSidebar";
import SendRequestForm from "@/ui/features/SendRequestForm";
import Button from "@/ui/shared/Button";
import LoginContainerVM from "./login_container.vm";

const LoginContainer = () => {
    const { showSidebar, dispatch } = LoginContainerVM()
    return (
        <div className={`flex flex-col md:flex-row container-mobile py-0 p-4 pt-6 sm:py-4 bg-bgBlack md:bg-white md:h-auto ${showSidebar ? '' : 'h-screen'}`}
        >
            <div
                className={`${showSidebar ? 'justify-center items-center' : ''} flex gap-x-10`}>
                <Button
                    className={`${showSidebar ? 'hidden' : 'flex'} h-11 w-11 bg-white p-1`}
                    onClick={() => dispatch(toggleSidebarView())}
                >
                    <ArrowLeft />
                </Button>
                <div className="justify-center items-center flex sm:hidden"><AzConLogoText /></div>
            </div>
            <div className="flex flex-col lg:flex-row w-full h-full">
                <LoginSidebar />
                <SendRequestForm />
            </div>
        </div>
    )
}

export default LoginContainer
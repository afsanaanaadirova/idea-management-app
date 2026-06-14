import { useState } from "react";
import LoginSidebar from "@/ui/containers/LoginSidebar";
import LoginSima from "@/ui/containers/LoginSima";
import SIMAQR from "@/ui/containers/SIMAQR";

const LoginSIMA = () => {
    const [step, setStep] = useState<"login" | "qr">("login");

    return (
        <div className="flex flex-col md:flex-row container-mobile py-0 p-4 pt-6 sm:py-4 bg-bgBlack md:bg-white md:h-auto">
            <div className="flex flex-col lg:flex-row w-full h-full">
                <LoginSidebar />

                {step === "login" ? (
                    <LoginSima onSuccess={() => setStep("qr")}  />
                ) : (
                    <SIMAQR onExpire={() => setStep("login")} setStep={setStep} />
                )}
            </div>
        </div>
    );
};

export default LoginSIMA;

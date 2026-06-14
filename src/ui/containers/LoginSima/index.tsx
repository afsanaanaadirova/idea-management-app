import { AZCON, SIMALogin } from "@/data/assets/vectors"
import { ButtonVariantsEnum } from "@/data/enum/button_variants.enum"
import Button from "@/ui/shared/Button"
import { LoginSIMAType } from "./login_SIMA.type";


const LoginSima = ({ onSuccess }: LoginSIMAType) => {
    return (
        <div className="flex flex-col gap-y-32 border rounded-r-[40px] basis-[55%] bg-white  items-center pt-[88px] px-20">
            <AZCON />
            <div>
                <div className="pb-10">
                    <h4 className="text-gray-800 text-30px700 pb-1">Daxil ol</h4>
                    <p className="text-14px400 text-gray-500">İDEA Bank – vətəndaşların bütün yeni təkliflərini toplayan və idarə edən rəqəmsal platformadır.</p>
                </div>
                <div className="border border-gray-200 p-6 rounded-4xl flex flex-col justify-center items-center gap-y-6">
                    <SIMALogin />
                    <p className="text-14px400 text-gray-500 w-48 text-center">Sima İmza ilə sistemə daxil ola bilərsiniz.</p>
                    <Button variant={ButtonVariantsEnum.FILLED} className="w-full" onClick={onSuccess}>Daxil ol</Button>
                </div>
            </div>
        </div>
    )
}

export default LoginSima
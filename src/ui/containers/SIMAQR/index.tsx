import { ArrowLeft, AZCON } from "@/data/assets/vectors"
import Button from "@/ui/shared/Button"
import { ButtonVariantsEnum } from "@/data/enum/button_variants.enum"
import { SIMAQRType } from "./SIMAQR.type"
import Image from "@/ui/shared/Image"
import { SIMAQRVM } from "./SIMAQR.vm"
import Loading from "@/ui/shared/Loading"

const SIMAQR = ({ onExpire, setStep }: SIMAQRType) => {
    const { qrUrl,
        minutes,
        seconds,
        isPending,
        isError,
    } = SIMAQRVM({ onExpire, setStep })
    return (
        <div className="flex flex-col gap-y-32 border rounded-r-[40px] basis-[55%] bg-white  items-center pt-[88px] px-20">
            <AZCON />
            <div className="w-full">
                <div className="pb-10 flex flex-col gap-y-8 items-start justify-self-start">
                    <Button variant={ButtonVariantsEnum.EMPTY} className="w-fit px-7 py-3.5" onClick={() => setStep("login")} ><ArrowLeft />Geri</Button>
                    <h4 className="text-gray-800 text-30px700 pb-1">Sima İmza ilə giriş</h4>
                </div>
                {isPending || isError ? <Loading /> :
                    <div className="border border-gray-200 p-6 rounded-4xl flex flex-col justify-center items-center gap-y-6">
                        <Image url={qrUrl} name={""} className="w-60 h-60" />
                        <Button variant={ButtonVariantsEnum.FILLED_GRAY} className="w-full" >Bitmə vaxtı: {minutes}:{seconds.toString().padStart(2, "0")}</Button>
                    </div>
                }
            </div>
        </div>
    )
}

export default SIMAQR
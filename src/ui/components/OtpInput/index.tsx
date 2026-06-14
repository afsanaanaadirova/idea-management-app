import { ButtonVariantsEnum } from '@/data/enum/button_variants.enum';
import Button from '@/ui/shared/Button';
import { OtpInput } from 'reactjs-otp-input';
import OtpInputComponentVM from './otp_input.vm';

const OtpInputComponent = ({ props }: { props?: { appealId?: number } }) => {
    const { otp,
        numInputs,
        handleOTPChange,
        clearOtp,
        handleSubmit } = OtpInputComponentVM(props)
    return (
        <div className='pt-6'>
            <OtpInput
                value={otp}
                onChange={handleOTPChange}
                placeholder='------'
                numInputs={6}
                shouldAutoFocus
                separator={<span></span>}
                className=' w-[clamp(44px,8vw,56px)]
    h-[clamp(44px,8vw,56px)]
    mx-1 md:mx-2
    text-[clamp(14px,3vw,18px)]
    rounded-2xl
    border
    border-[#CDD5DF]
    text-center
    focus:outline-none
    focus:ring-2
    focus:ring-blue-500
    transition-all
    justify-center'

            />
            <div className="flex gap-3 mt-12 justify-between">
                <Button
                    variant={ButtonVariantsEnum.FILLED_GRAY}
                    onClick={clearOtp}
                    name="close"
                    type="button"
                    className="h-14 rounded-2xl text-gray-950 text-18px600 cursor-pointer"
                >Bağla</Button>
                <Button
                    type="button"
                    onClick={handleSubmit}
                    variant={otp.length < numInputs ? ButtonVariantsEnum.DISABLED : ButtonVariantsEnum.FILLED}
                    disabled={otp.length < numInputs}
                    className={`h-14 rounded-2xl cursor-pointer text-18px600! ${otp.length < numInputs ? 'text-gray-500' : 'text-white'} `}
                >Təsdiq et</Button>
            </div>
        </div>
    );
}


export default OtpInputComponent

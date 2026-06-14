import { useAppSelector } from "@/app/hooks/useRedux";
import { EMailIcon } from "@/data/assets/vectors"
import OtpInputComponent from "@/ui/components/OtpInput";

const EmailVerificationModal =({ props }: { props?: { appealId?: number } })  => {
    const value = useAppSelector(
      (state) => state.modal.value
    );
  return (
    <div className="px-6 md:px-[62px] text-center py-6 flex flex-col justify-center items-center">
      <EMailIcon />
      <div>
        <h5 className="text-gray-800 text-24px600 pt-6 pb-2">Zəhmət olmasa, müraciətinizi təsdiq edin</h5>
        <p className="text-gray-500 text-16px400">Xüsusi şifrə <span className="text-blue-800">{value}</span> hesabınıza göndərildi</p>
      </div>
      <div>
        <OtpInputComponent props={props} />
      </div>
    </div>
  )
}

export default EmailVerificationModal
import { CallOutWarning, CheckIcon } from "@/data/assets/vectors";
import { ButtonVariantsEnum } from "@/data/enum/button_variants.enum";
import Button from "@/ui/shared/Button";
import UpdateUserModalVM from "./update_user_modal.vm";

const UpdateUserModal = () => {
  const { handleClose,handleConfirm,userUpdate } = UpdateUserModalVM();
  return (
    <div className="p-8 flex flex-col justify-center items-center max-full md:w-[496px] mx-auto">
      <CallOutWarning />
      <div className="py-8 text-center">
        <h5 className="text-gray-800 text-24px600">
          İstifadəçi məlumatlarını dəyişməyə əminsiniz ?
        </h5>
        {/* <p className="text-gray-500 text-16px400">
          Super-vayzer olaraq sistemə giriş edə bilməzsiniz. Zəhmət olmasa,
          səlahiyyətli şəxs olaraq sistemə giriş etməyi sınayın.
        </p> */}
      </div>
      <div className="flex justify-between gap-3 w-full">
        <Button
          onClick={() => handleClose()}
          className="text-18px600"
          variant={ButtonVariantsEnum.FILLED_GRAY}
        >
          Bağla
        </Button>
        <Button  variant={ButtonVariantsEnum.FILLED} isLoading={userUpdate.isPending} className="text-18px600" onClick={handleConfirm}>
          Təsdiq et <CheckIcon />
        </Button>
      </div>
    </div>
  );
};

export default UpdateUserModal;

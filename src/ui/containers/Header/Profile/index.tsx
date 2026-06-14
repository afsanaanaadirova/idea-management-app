import { LogOutIcon, UserLoad } from '@/data/assets/vectors';
import { ButtonVariantsEnum } from '@/data/enum/button_variants.enum';
import { ModalTypeEnum } from '@/data/enum/modal_type.enum';
import Modal from '@/ui/shared/Modal';
import Popover from '@/ui/shared/Popover';
import { HeaderVM } from '../header.vm';
import { setModal } from '@/app/store/modalSlice';
import ModalComponent from '@/ui/components/ModalComponent';
import { ActorTypeMap } from '@/data/utils/actorFormatter';
import { ActorTypeEnum } from '@/data/enum/actor_type.enum';
import { clearCookies } from '@/app/helpers/cookies';

const HeaderProfile = () => {
    const { modal, dispatch, decodedToken } = HeaderVM()
      const hasClosedModal = () => {
    clearCookies("token");
    clearCookies("actorTypeId");
    location.href = "/login";
  };
    return (
        <>
            {/* {
                requestState === RequestStateEnum.LOADING && <HeaderProfileSkeleton />
            } */}
            {/* {requestState === RequestStateEnum.SUCCESS &&
                <div> */}
            <Popover
                panelClassName="right-0 bg-white [box-shadow:0px_4px_6px_-2px_rgba(16,24,40,0.03)] [box-shadow:0px_12px_16px_-4px_rgba(16,24,40,0.08)]"
                button={
                    <div className="hidden cursor-pointer md:flex relative border border-gray-200 rounded-2xl h-14 px-4 whitespace-nowrap items-center justify-center">
                        {(
                            <div className="flex items-center gap-x-2">
                                <div className="w-8 h-8 overflow-hidden rounded-full bg-gray-100 flex items-center justify-center">
                                    <span className='text-14px600 text-gray-600'>{decodedToken?.UserName && decodedToken.UserSurname && `${decodedToken.UserName.charAt(0)}${decodedToken.UserSurname.charAt(0)}` }</span>
                                </div>
                                <div className="flex flex-col text-left">
                                    <p className="text-14px500">
                                        {decodedToken?.UserName + " " + decodedToken?.UserSurname}
                                    </p>
                                    <div className="text-12px400 text-gray-500">
                                         {ActorTypeMap[Number(decodedToken?.CurrentRoleId) as ActorTypeEnum]}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                }
            >
                <div className="tooltip relative border border-gray-200 rounded-lg p-3 w-[308px]">
                    <ul>
                        <li
                            onClick={() => {
                                dispatch(
                                    setModal({
                                        isOpen: true,
                                        type: ModalTypeEnum.CHANGE_ROLE_MODAL,
                                        className: "px-8",
                                        title: "Yeni istifadəçi əlavə et",
                                    })
                                );
                            }}
                            className="flex p-3 items-center rounded-lg text-gray-600 gap-x-3 hover:bg-blue-50 cursor-pointer"
                        >
                            <UserLoad />
                            Rolu dəyiş
                        </li>
                        <li
                            onClick={hasClosedModal}
                            className="flex p-3 items-center rounded-lg text-error-500 gap-x-3 hover:bg-blue-50 cursor-pointer"
                        >
                            <LogOutIcon />
                            Çıxış
                        </li>
                    </ul>
                </div>
            </Popover>
            <Modal
                visible={modal.isOpen && modal.type === ModalTypeEnum.CHANGE_ROLE_MODAL}
                setVisible={(val) => dispatch(setModal({ ...modal, isOpen: val }))}
                dialogClassName="rounded-3xl bg-white  w-154"
                backgroundClassName="bg-modalBackground backdrop-blur-lg"
                hasClose={false}
            >
                <ModalComponent
                    factoryType={ModalTypeEnum.CHANGE_ROLE_MODAL}
                    variant={ButtonVariantsEnum.FILLED_WARNING}
                    onClick={() => {
                        dispatch(
                            setModal({
                                isOpen: true,
                                type: ModalTypeEnum.CHANGE_ROLE_MODAL,
                                className: "px-8",
                                title: "Yeni istifadəçi əlavə et",
                            })
                        );
                    }}
                    modal={modal}
                />
            </Modal>
        </>

    )
}

export default HeaderProfile

import UsersTreeTable from "../UsersTreeTable";
import AdjustmentsContainerVM from "./adjustments_container.vm";
import Modal from "@/ui/shared/Modal";
import { setModal } from "@/app/store/modalSlice";

const AdjustmentsContainer = () => {
  const {
    modal,
    dispatch,
    checkModalInside,
    modalVisibleTypes,
    hasCloseModal,
    userId,
    setUserId,
    organisations,
    setSearchParams,
    selectedId,
    setSelectedId,
  } = AdjustmentsContainerVM();

  return (
    <div className="container flex gap-x-6 py-8">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col  h-fit max-h-[700px] w-[392px] shrink-0 ">
        <div className="p-5 pb-3">
          <h2 className="text-gray-800 font-bold text-lg mb-4">
            Struktur Elementləri
          </h2>
        </div>

        <div className="flex-1 overflow-y-auto px-3 pb-5 custom-scrollbar cursor-pointer">
          <div
            onClick={() => {
              setSelectedId(null);
              setSearchParams((params) => {
                const newParams = new URLSearchParams(params);
                newParams.delete("OrganisationId"); 
                return newParams;
              });
            }}
            className={`w-full border-b border-gray-200 flex items-center justify-between px-4 py-3.5 rounded-xl transition-all duration-200 group mb-1
    ${!selectedId 
                ? "bg-blue-50 text-blue-700 font-semibold border-l-4 border-l-blue-600 "
                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900 border-l-4 border-l-transparent"
              }`}
          >
            <span className="text-sm">Hamısı</span>
            {!selectedId && (
              <div className="w-1.5 h-1.5 rounded-full bg-blue-600 shadow-[0_0_8px_rgba(37,99,235,0.6)]"></div>
            )}
          </div>
          <div className="space-y-1">
            {organisations.data !== undefined &&
              organisations.data.length > 0 ? (
              organisations.data.map((company) => (
                <div
                  key={company.id}
                  onClick={() => {
                    setSelectedId(company.id);
                    setSearchParams((params) => {
                      const newParams = new URLSearchParams(params);
                      newParams.set("OrganisationId", String(company.id));
                      return newParams;
                    });
                  }}
                  className={`w-full border-b border-gray-200 flex items-center justify-between px-4 py-3.5 rounded-xl transition-all duration-200 group
                ${selectedId === company.id
                      ? "bg-blue-50 text-blue-700 font-semibold border-l-4 border-l-blue-600 "
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900 border-l-4 border-l-transparent"
                    }`}
                >
                  <span className="text-sm truncate pr-2">{company.name}</span>
                  {selectedId === company.id && (
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-600 shadow-[0_0_8px_rgba(37,99,235,0.6)]"></div>
                  )}
                </div>
              ))
            ) : (
              <div className="text-center py-10 text-gray-400 text-sm italic">
                Nəticə tapılmadı...
              </div>
            )}
          </div>
        </div>
      </div>
      <UsersTreeTable userId={userId} setUserId={setUserId} />
      <Modal
        visible={
          modal.isOpen &&
          modal.type !== null &&
          modalVisibleTypes.includes(modal.type)
        }
        setVisible={(val) =>
          dispatch(setModal({ ...modal, isOpen: val, title: modal.title }))
        }
        dialogClassName="rounded-3xl bg-white"
        backgroundClassName="bg-modalBackground backdrop-blur-lg"
        hasClose={hasCloseModal()}
      >
        {checkModalInside()}
      </Modal>
    </div>
  );
};

export default AdjustmentsContainer;

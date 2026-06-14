import IdeasDetailContainerVM from "./ideas_detail_container.vm";
import Card from "@/ui/components/Card";
import { StatusPill } from "@/ui/components/StatusPill";
import Button from "@/ui/shared/Button";
import { ArrowIcon, RefreshIcon } from "@/data/assets/vectors";
import Modal from "@/ui/shared/Modal";
import { ModalTypeEnum } from "@/data/enum/modal_type.enum";
import { setModal } from "@/app/store/modalSlice";
import RatingContainer from "@/ui/containers/RatingContainer";
import IdeasInfoContainer from "@/ui/containers/IdeasInfoContainer";
import CriteriasContainer from "../CriteriasContainer";
import { formatDate } from "@/data/utils/dateFormatter";
import { getStatusEnum } from "@/data/utils/statusMapper";
import { ButtonVariantsEnum } from "@/data/enum/button_variants.enum";
import { BottomPanel } from "@/ui/components/BottomPanel";

function IdeaDetailContainer() {
  const {
    dataTitle,
    dispatch,
    modal,
    checkModalInside,
    isLoading,
    isLeader,
    hasCloseModal,
    showCriterias,
    modalVisibleTypes,
    ideaResponse,
    appealClaims,
    navigate
  } = IdeasDetailContainerVM();

  if (isLoading || !ideaResponse) {
    return (
      <div className="my-8">
        <div className="container pb-26">
          <div className="w-full flex gap-x-6">
            {/* Sol blok skeleton */}
            <div className="w-[64%] border rounded-2xl border-gray-200 p-6 animate-pulse space-y-4">
              <div className="h-6 bg-gray-200 rounded w-1/3" />
              <div className="h-4 bg-gray-200 rounded w-full" />
              <div className="h-4 bg-gray-200 rounded w-5/6" />
              <div className="h-32 bg-gray-200 rounded" />
            </div>

            {/* Sağ blok skeleton */}
            <div className="w-[36%] border rounded-2xl border-gray-200 p-6 animate-pulse space-y-4">
              <div className="h-6 bg-gray-200 rounded w-1/2" />
              <div className="h-4 bg-gray-200 rounded w-full" />
              <div className="h-4 bg-gray-200 rounded w-4/5" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="my-8">
      <div className="container pb-26">
        <div className="w-full flex justify-between items-start gap-x-6">
          <div className="w-[64%] border rounded-2xl border-gray-200 p-6">
            <Card
              dataTitle={dataTitle}
              cardData={ideaResponse.data}
              className=""
            />
            <div className="w-full">
              <IdeasInfoContainer data={ideaResponse.data} />
              <RatingContainer
                ideaStatus={ideaResponse.data.statusId}
                totalRating={Number(ideaResponse.data.appealCriterionValue)}
                comments={ideaResponse.data.comments}
              />
              {showCriterias && (
                <CriteriasContainer
                  ideaId={ideaResponse.data.id}
                  data={
                    isLeader
                      ? (ideaResponse.data.appealCriterionsForLeader ?? [])
                      : (ideaResponse.data.appealCriterionForConfirmatories ??
                        [])
                  }
                />
              )}
            </div>
          </div>
          <div className="w-[36%] border rounded-2xl border-gray-200 bg-white">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-20px600 text-gray-800">Tarixçə</h2>
                {appealClaims && appealClaims.length > 0 && (
                  <Button
                    type="button"
                    className="w-41 h-9 px-4 py-2 flex justify-center items-center rounded-lg bg-gray-900"
                    onClick={() =>
                      dispatch(
                        setModal({
                          isOpen: true,
                          type: ModalTypeEnum.CHANGE_STATUS,
                        }),
                      )
                    }
                  >
                    <p className="text-14px600 flex items-center gap-2 text-white shrink-0">
                      Statusu dəyişdir
                    </p>
                    <RefreshIcon />
                  </Button>
                )}
              </div>
              <div className="space-y-6">
                {ideaResponse.data.appealStatuses?.length ? (
                  ideaResponse.data.appealStatuses.map((entry, index) => (
                    <div key={index} className="space-y-2">
                      <p className="text-16px600 text-gray-800">
                        {entry.userName}
                      </p>
                      <p className="text-12px400 text-gray-500">
                        {formatDate(entry.createdAt, true)}
                      </p>
                      <p className="text-16px400 text-gray-800 mt-2">
                        {entry.text}
                      </p>
                      <div className="mt-5 w-full">
                        <StatusPill
                          className="w-full h-8"
                          status={getStatusEnum(entry.appealStatusName)}
                        />
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-16px500 text-gray-600 opacity-50">
                    Dəyişiklik yoxdur.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Modal
        visible={
          modal.isOpen &&
          modal.type !== null &&
          modalVisibleTypes.includes(modal.type)
        }
        setVisible={(val) => dispatch(setModal({ ...modal, isOpen: val }))}
        dialogClassName={`rounded-3xl bg-white ${modal.type === ModalTypeEnum.APPROVER_CRITERIAS_DETAIL ? "w-220" : "w-154"}`}
        backgroundClassName="bg-modalBackground backdrop-blur-lg"
        hasClose={hasCloseModal()}
      >
        {checkModalInside()}
      </Modal>
      <BottomPanel
        children={
          <div className="flex gap-3">
            <div className="container">
              <Button
                variant={ButtonVariantsEnum.FILLED_GRAY}
                type="button"
                className="w-60 cursor-pointer"
                onClick={() => {
                  navigate(-1);
                }}
              >
                <ArrowIcon />
                Geriyə
              </Button>
            </div>

          </div>
        }
      />
    </div >
  );
}

export default IdeaDetailContainer;
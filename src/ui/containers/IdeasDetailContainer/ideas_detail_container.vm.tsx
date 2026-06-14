import { CardTitleType } from "@/ui/components/Card/card.type";
import { DataType, DecodedToken } from "./ideas_detail_container.type";
import { AppealsStatusEnum } from "@/data/enum/appeals_status.enum";
import { StatusPill } from "@/ui/components/StatusPill";
import { useNavigate, useParams } from "react-router-dom";
import { ModalTypeEnum } from "@/data/enum/modal_type.enum";
import { ReactElement, useState, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/app/hooks/useRedux";
import ModalComponent from "@/ui/components/ModalComponent";
import { ButtonVariantsEnum } from "@/data/enum/button_variants.enum";
import { toastify } from "@/ui/shared/Toast";
import { setModal, setResetModal } from "@/app/store/modalSlice";
import usePermission from "@/app/helpers/usePermission";
import { ActorTypeEnum } from "@/data/enum/actor_type.enum";
import { getCookie } from "@/app/utils/cookies";
import { useGetIdeaById } from "@/app/entities/ideas/api/get_idea_by_id_api";
import { useChangeIdeaStatus } from "@/app/entities/ideas/api/change_idea_status.api";
import { jwtDecode } from "jwt-decode";
import { useHeaderContent } from "@/app/hooks/userHeaderContent";
import { useAppealClaims } from "@/app/entities/dropdowns/api/appealClaims.api";

function IdeasDetailContainerVM() {
    useHeaderContent({
        title: "İdeyalar",
    });
    const { id } = useParams();
    const queryId = id ? Number(id) : 0;
    const [parentId, setParentId] = useState<number | null>();
    const navigate = useNavigate()

    const { data: ideaResponse, isError, isLoading } = useGetIdeaById(queryId);
    const { data: appealClaims } = useAppealClaims(`?roleId=${ideaResponse?.data?.roleId}&statusId=${ideaResponse?.data?.statusId}`)

    const isLeader = usePermission([ActorTypeEnum.LEADER]);
    const actorTypeId = getCookie("actorTypeId");
    const actor = actorTypeId ? Number(actorTypeId) : null;

    const token = getCookie("token");

    useEffect(() => {
        if (!token || !ideaResponse?.data?.comments?.length) return;

        const decodedToken = jwtDecode<DecodedToken>(token);

        const matchedComment = ideaResponse.data.comments.find(
            item =>
                item.userId === Number(decodedToken.UserId) &&
                item.parentId === null
        );
        setParentId(matchedComment?.id ?? null);
    }, [token, ideaResponse?.data?.comments]);


    const modal = useAppSelector((state) => state.modal);
    const dispatch = useAppDispatch();

    const [showCriterias, setShowCriterias] = useState(false);

    const changeIdeaStatus = useChangeIdeaStatus();

    useEffect(() => {
        if (actor === ActorTypeEnum.APPROVER || actor === ActorTypeEnum.LEADER) {
            setShowCriterias(true);
        }
    }, [actor]);

    useEffect(() => {
        if (isError) {
            console.log("İdeya məlumatları yüklənərkən xəta baş verdi");
        }
    }, [isError]);

    const dataTitle: CardTitleType<DataType>[] = [
        {
            name: <p className="text-18px600 text-gray-800">İdeyanın ID-si </p>,
            className: "p-4 pb-0 rounded-t-xl flex justify-start items-center gap-2",
            render: (data) => (
                <p className="text-18px600 text-gray-800">#{data.id}</p>
            ),
        },
        {
            name: <p className="text-14px400 text-gray-500">Müraciət tarixi</p>,
            className: "p-0 ml-4 mt-6",
            render: (data) => <p className="text-14px500 text-gray-500 w-1/2 text-right">{data.appliedDate}</p>
        },
        {
            name: <p className="text-14px400 text-gray-500">Ad Soyad Ata adı</p>,
            className: "p-0 ml-4 mt-4",
            render: (data) => (
                <p className="text-14px500 text-gray-800 w-1/2 text-right">
                    {data.fullname}
                </p>
            ),
        },
        {
            name: <p className="text-14px400 text-gray-500">Email</p>,
            className: "p-0 ml-4 mt-4",
            render: (data) => (
                <p className="text-14px500 text-gray-800 w-1/2 text-right">
                    {data.email}
                </p>
            ),
        },
        {
            name: <p className="text-14px400 text-gray-500">Qurum</p>,
            className: "p-0 ml-4 mt-4",
            render: (data) => (
                <p className="text-14px500 text-gray-800 w-1/2 text-right">
                    {data.organizationName}
                </p>
            ),
        },
        {
            name: <p className="text-14px400 text-gray-500">Mövzu</p>,
            className: "p-0 ml-4 mt-4",
            render: (data) => (
                <p className="text-14px500 text-gray-800 w-1/2 text-right">
                    {data.topic}
                </p>
            ),
        },
        {
            name: <p className="text-14px400 text-gray-500">Status</p>,
            className: "p-0 ml-4 mt-4 rounded-b-xl",
            render: (data) => (
                <StatusPill status={data.statusId as AppealsStatusEnum} />
            ),
        },
    ] as const;
    const onConfirmStatusChange = () => {
        const id = ideaResponse?.data.id;
        if (!actor || !id) {
            return;
        }
        const payload = {
            id,
            data: {
                appealStatusId: modal.value.status,
                text: modal.value.text,
            },
        };
        changeIdeaStatus.mutate(payload, {
            onSuccess: () => {
                toastify.success("Status dəyişdirildi");
                dispatch(setModal({ isOpen: false, type: null }));
                dispatch(setResetModal());
            },
        });
    };

    const onConfirmTopicChange = () => {
        toastify.success("Mövzu dəyişdirildi");
        dispatch(setResetModal());
    };

    const hasCloseModal = () => {
        if (
            modal.type === ModalTypeEnum.ADD_COMMENT_LEADER ||
            modal.type === ModalTypeEnum.ADD_COMMENT_OPERATOR ||
            modal.type === ModalTypeEnum.ADD_COMMENT_APPROVER
        ) {
            return false;
        } else {
            return true;
        }
    };
    const checkModalInside = () => {
        const checkModal: Partial<Record<ModalTypeEnum, ReactElement>> = {
            [ModalTypeEnum.CHANGE_STATUS]: (
                <div className="">
                    <ModalComponent
                        variant={ButtonVariantsEnum.FILLED}
                        onClick={() => { }}
                        modal={modal}
                        factoryType={ModalTypeEnum.CHANGE_STATUS}
                        props={{
                            roleId: ideaResponse?.data?.roleId,
                            ...(ideaResponse?.data?.statusId && { statusId: ideaResponse?.data?.statusId }),
                        }}
                    />
                </div>
            ),
            [ModalTypeEnum.ADD_COMMENT_LEADER]: (
                <div>
                    <ModalComponent
                        variant={ButtonVariantsEnum.FILLED}
                        onClick={() => { }}
                        modal={modal}
                        factoryType={ModalTypeEnum.ADD_COMMENT_LEADER}
                        props={{
                            appealId: ideaResponse?.data.id,
                            ...(parentId && { parentId }),
                        }}
                    />
                </div>
            ),

            [ModalTypeEnum.ADD_COMMENT_APPROVER]: (
                <div className="">
                    <ModalComponent
                        variant={ButtonVariantsEnum.FILLED}
                        onClick={() => { }}
                        modal={modal}
                        factoryType={ModalTypeEnum.ADD_COMMENT_APPROVER}
                        props={{
                            appealId: ideaResponse?.data.id,
                            ...(parentId && { parentId }),
                        }}
                    />
                </div>
            ),
            [ModalTypeEnum.RE_EVALUATE_COMMENT]: (
                <div className="">
                    <ModalComponent
                        variant={ButtonVariantsEnum.FILLED}
                        onClick={() => { }}
                        modal={modal}
                        factoryType={ModalTypeEnum.RE_EVALUATE_COMMENT}
                    />
                </div>
            ),
            [ModalTypeEnum.STATUS_CHANGE_CONFIRM]: (
                <div className="">
                    <ModalComponent
                        variant={ButtonVariantsEnum.FILLED}
                        onClick={onConfirmStatusChange}
                        modal={{ ...modal, type: ModalTypeEnum.WARNING }}
                    />
                </div>
            ),
            [ModalTypeEnum.TOPIC_CHANGE_CONFIRM]: (
                <div className="">
                    <ModalComponent
                        variant={ButtonVariantsEnum.FILLED}
                        onClick={onConfirmTopicChange}
                        modal={{ ...modal, type: ModalTypeEnum.WARNING }}
                    />
                </div>
            ),
            [ModalTypeEnum.APPROVER_CRITERIAS_DETAIL]: (
                <div className="">
                    <ModalComponent
                        variant={ButtonVariantsEnum.EMPTY}
                        onClick={() => { }}
                        modal={modal}
                        factoryType={ModalTypeEnum.APPROVER_CRITERIAS_DETAIL}
                    />
                </div>
            ),
            [ModalTypeEnum.ADD_COMMENT_OPERATOR]: (
                <div className="">
                    <ModalComponent
                        variant={ButtonVariantsEnum.EMPTY}
                        onClick={() => { }}
                        modal={modal}
                        factoryType={ModalTypeEnum.ADD_COMMENT_OPERATOR}
                        props={{
                            appealId: ideaResponse?.data.id,
                            ...(parentId && { parentId }),
                        }}
                    />
                </div>
            ),
        };
        return modal.type && checkModal[modal.type];
    };
    const modalVisibleTypes = [
        ModalTypeEnum.WARNING,
        ModalTypeEnum.CHANGE_STATUS,
        ModalTypeEnum.ADD_COMMENT_LEADER,
        ModalTypeEnum.ADD_COMMENT_OPERATOR,
        ModalTypeEnum.ADD_COMMENT_APPROVER,
        ModalTypeEnum.RE_EVALUATE_COMMENT,
        ModalTypeEnum.TOPIC_CHANGE_CONFIRM,
        ModalTypeEnum.APPROVER_CRITERIAS_DETAIL,
        ModalTypeEnum.STATUS_CHANGE_CONFIRM,
    ];
    return {
        dataTitle,
        navigate,
        dispatch,
        modal,
        checkModalInside,
        isLeader,
        hasCloseModal,
        showCriterias,
        modalVisibleTypes,
        actorTypeId,
        ideaResponse,
        isLoading,
        appealClaims
    };
}

export default IdeasDetailContainerVM;

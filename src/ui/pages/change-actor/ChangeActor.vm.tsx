import { useHeaderContent } from "@/app/hooks/userHeaderContent";

export type GetISSubjectLegalRightDataModel = {
  isId: number;
  recordId: string;
  additionalInformation: string;
  isPersonalDataTransCrossBorder: boolean;

  dataProtectionOfficer: {
    isId: number;
    fullName: string;
    position: string;
    postIndex: string;
    webSite: string;
    phone: string;
    email: string;
  };

  ownerPrivacyDeclaration: {
    isId: number;
    text: string;
    link: string;
    fileId: number | null;
    file: {
      id: number;
      fileName: string;
      contentType: string;
      filePath: string;
      contentLength: number;
      fileBytes: string | null;
    } | null;
  };

};

const ChangeActorVM = () => {
  useHeaderContent({
    title: "Müraciətlər",
  });

  const handleSetCookie1 = () => {
    document.cookie = "actorTypeId=1; path=/; max-age=604800";
  };

  const handleSetCookie2 = () => {
    document.cookie = "actorTypeId=2; path=/; max-age=604800";
  };

  const handleSetCookie3 = () => {
    document.cookie = "actorTypeId=3; path=/; max-age=604800";
  };

  const handleSetCookie4 = () => {
    document.cookie = "actorTypeId=4; path=/; max-age=604800";
  };


  // const dataTitle: CardTitleType<GetISSubjectLegalRightDataModel>[] = [
  //   {
  //     name: <p className="text-14px400 text-gray-500"> Fərdi məlumatlar transsərhəd ötürülürmü?</p>,
  //     className: "p-4 bg-gray-50 rounded-xl my-4",
  //     render: () => (
  //       <p className="text-14px500 text-gray-800 w-1/2" >
  //         {data?.isPersonalDataTransCrossBorder ? "Hə" : "Yox"}
  //       </p>
  //     ),
  //   },
  //   {
  //     name: <p className="text-14px500 text-gray-800" > Transsərhəd ötürülən məlumatların kateqoriyaları </p>,
  //     className: "p-4 bg-gray-50 rounded-t-xl",
  //     render: () => null,
  //   },
  //   {
  //     name: <p className="text-14px400 text-gray-500" > Kimliyi təsdiq edən məlumatlar </p>,
  //     className: "p-4 bg-gray-50",
  //     render: () => <p className="text-14px500 text-gray-800 w-1/2" > Yoxdur </p>,
  //   },
  //   {
  //     name: <p className="text-14px400 text-gray-500" > Əlaqə məlumatları </p>,
  //     className: "p-4 bg-gray-50 rounded-b-xl",
  //     render: () => <p className="text-14px500 text-gray-800 w-1/2" > Yoxdur </p>,
  //   },
  // {
  //   name: null,
  //   className: "p-4 bg-gray-50 rounded-xl my-4",
  //   show: Boolean(data?.inputs.find((input) => input.inputTypeId === CardStepsEnum.TRANSFER_PURPOSE)),
  //   render: (item) => <RecursiveIS isId={CardStepsEnum.TRANSFER_PURPOSE} inputs={item.inputs} />,
  // },
  // {
  //   name: <p className="text-14px400 text-gray-500 mb-2" > Ötürüldüyü ölkənin adı </p>,
  //   className: "p-4 bg-gray-50 rounded-xl flex flex-col gap-2",
  //   render: (item) => renderISInputValues(item.inputs, CardStepsEnum.RECIPIENT_COUNTRY_NAME),
  // },
  // ] as const;


  return {
    handleSetCookie1, handleSetCookie2, handleSetCookie3, handleSetCookie4
  }
}

export default ChangeActorVM

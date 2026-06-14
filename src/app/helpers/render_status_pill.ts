// import { AppealsStatusEnum } from "@/data/enum/appeals_status.enum";

// export const renderStatusPill = (status: number) => {
//     const defaultStyle =
//         "bg-gray-50 text-gray-600 text-12px700 py-1 px-4 h-[26px] rounded-md border-none";

//     const statusStyles: Record<string, string> = {
//         [AppealsStatusEnum.DRAFT]: "bg-gray-50 text-gray-600",
//         [AppealsStatusEnum.CHECKING]: "bg-warning-50 text-warning-600",
//         [AppealsStatusEnum.WAITING]: "bg-purple-50 text-purple-600",
//         [AppealsStatusEnum.REJECTION_EXPECTED]: "bg-error-50 text-error-600",
//         [AppealsStatusEnum.CONFIRMATION_EXPECTED]: "bg-success-50 text-success-600",
//         [AppealsStatusEnum.REGISTERED]: "bg-blueDark-50 text-blueDark-500",
//         [AppealsStatusEnum.REFUSED]: "bg-error-50 text-error-600",
//         [AppealsStatusEnum.SIGNATURE]: "bg-blueDark-50 text-blueDark-500",
//         [AppealsStatusEnum.NOT_SIGNED]: "bg-error-50 text-error-600",
//     };

//     return statusStyles[status] || defaultStyle;
// };

// // Object format
// // const statusStyles: Record<string, string> = {
// //     [AppealsStatusEnum.CHECKING]: "bg-warning-50 text-warning-600",
// //     [AppealsStatusEnum.WAITING]: "bg-[#F5F3FF] text-[#7839EE]",
// //     [AppealsStatusEnum.REJECTION_EXPECTED]: "bg-error-50 text-error-600",
// //     [AppealsStatusEnum.CONFIRMATION_EXPECTED]: "bg-success-50 text-success-600",
// //     [AppealsStatusEnum.REGISTERED]: "bg-[#EFF4FF] text-[#155EEF]",
// //     [AppealsStatusEnum.REFUSED]: "bg-error-50 text-error-600",
// //     [AppealsStatusEnum.SIGNATURE]: "bg-[#EFF4FF] text-[#155EEF]",
// //     [AppealsStatusEnum.NOT_SIGNED]: "bg-error-50 text-error-600",
// // };

// // const renderOrderStatusClassName = Object.fromEntries(
// //     Object.entries(statusStyles).map(([key, value]) => [
// //         key,
// //         () => ({ className: cn(value, defaultStyle) }),
// //     ])
// // );

// // export default renderOrderStatusClassName;

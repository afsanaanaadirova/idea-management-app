import { ButtonVariantsEnum } from "@/data/enum/button_variants.enum";
import React, { useCallback } from "react";

export const ButtonVM = () => {
  const variants: Record<ButtonVariantsEnum, string> = {
    [ButtonVariantsEnum.FILLED]:
      "!text-white bg-blue-600 border-none [&_.spinner]:border-white disabled:bg-blue-200 disabled:cursor-not-allowed hover:bg-blue-800",
    [ButtonVariantsEnum.FILLED_LIGHT]:
      "!text-blue-600 bg-blue-50 border-none [&_.spinner]:border-white disabled:bg-blue-200 disabled:cursor-not-allowed hover:bg-blue-200",
    [ButtonVariantsEnum.FILLED_BLACK]:
      "!text-white bg-gray-800 border-none [&_.spinner]:border-white disabled:bg-blue-200 disabled:cursor-not-allowed hover:bg-gray-500",
    [ButtonVariantsEnum.OUTLINED]:
      "!text-blue-600 bg-transparent border border-blue-200 [&_.spinner]:border-blue-600 disabled:cursor-not-allowed hover:bg-blue-50",
    [ButtonVariantsEnum.EMPTY]:
      "border bg-white border-gray-300 [&_.spinner]:border-black disabled:cursor-not-allowed hover:bg-gray-200 disabled:bg-gray-300 disabled:border-gray-300 disabled:text-gray-500",
    [ButtonVariantsEnum.FILLED_ERROR]:
      "!text-white bg-error-600 border-none text-error-600 disabled:cursor-not-allowed hover:bg-error-700",
    [ButtonVariantsEnum.OUTLINED_ERROR]:
      "!text-error-600 border border-error-200 [&_.spinner]:border-warning-600 disabled:bg-warning-50 disabled:border-warning-50 disabled:text-warning-300 disabled:cursor-not-allowed hover:bg-error-50",
    [ButtonVariantsEnum.FILLED_GRAY]:
      "bg-gray-100 border-none [&_.spinner]:border-white disabled:bg-error-200 disabled:cursor-not-allowed hover:bg-gray-200",
    [ButtonVariantsEnum.FILLED_WARNING]:
      "!text-white bg-warning-600 border-none [&_.spinner]:border-white disabled:bg-error-200 disabled:cursor-not-allowed hover:bg-warning-700",
    [ButtonVariantsEnum.FILLED_GREEN]:
      "!text-white bg-success-report border border-success-500 [&_.spinner]:border-white disabled:bg-error-200 disabled:cursor-not-allowed hover:bg-success-300",
    [ButtonVariantsEnum.OUTLINED_GRAY]:
      "text-white bg-transparent-report border border-gray-200 [&_.spinner]:border-white disabled:bg-error-200 disabled:cursor-not-allowed hover:bg-gray-100",
    [ButtonVariantsEnum.DISABLED]:
      "bg-gray-300 [&_.spinner]:border-white disabled:bg-gray-300 disabled:cursor-not-allowed border-none ",
  };

  const rippleEffect = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const circle = document.createElement("span");
    const diameter = Math.max(
      e.currentTarget.clientWidth,
      e.currentTarget.clientHeight
    );

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = x + "px";
    circle.style.top = y + "px";
    e.currentTarget.appendChild(circle);

    setTimeout(() => {
      circle.remove();
    }, 600);
  }, []);

  return {
    variants,
    rippleEffect,
  };
};

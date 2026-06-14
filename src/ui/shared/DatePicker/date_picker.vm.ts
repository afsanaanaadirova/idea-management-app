/* eslint-disable react-hooks/rules-of-hooks */

import React, { useCallback, useEffect, useRef, useState } from "react";
import { default as ReactDatePicker } from "react-datepicker";
import { FieldValues, useFormContext, UseFormReturn } from "react-hook-form";
import { format, isValid, parse } from "date-fns";
import { DatePickerVMType } from "./date_picker.type";
import { useClickAway } from "@/app/hooks/useClickAway";

const DatePickerVM = ({
  DATE_FORMAT,
  value,
  setValue,
  name,
  minDate,
}: DatePickerVMType) => {
  const dateRef = useRef<ReactDatePicker>(null);
  const containerRef = useRef<HTMLDivElement>(null!);
  const [isManualInput, setIsManualInput] = useState(false);
  const [internalValue, setInternalValue] = useState(value || "");

  const [isOpen, setIsOpen] = useState(false);

  // React Hook Form integration
  // Note: useFormContext is called here. If component is used without FormProvider,
  // react-hook-form will throw. Component should be used within FormProvider when form integration is needed.
  // For standalone usage without forms, don't provide the 'name' prop.
  let methods: UseFormReturn<FieldValues> | null = null;
  let hasMethods = false;

  // Call useFormContext - will throw if not in FormProvider, but that's expected
  // when component is used without form integration (i.e., without 'name' prop)
  try {
    methods = useFormContext<FieldValues>();
    hasMethods = Boolean(methods && methods.formState);
  } catch {
    // Not in FormProvider - component can still work without form integration
    // This is expected when component is used standalone (without 'name' prop)
    hasMethods = false;
  }

  const parseDateInput = useCallback(
    (inputDate: string): Date | null => {
      if (!inputDate || typeof inputDate !== "string") {
        return null;
      }

      const formats = [
        { regex: /^(\d{2})\/(\d{2})\/(\d{4})$/, separator: "/" }, // dd/MM/yyyy
        { regex: /^(\d{2})\.(\d{2})\.(\d{4})$/, separator: "." }, // dd.MM.yyyy
        { regex: /^(\d{2})-(\d{2})-(\d{4})$/, separator: "-" }, // dd-MM-yyyy
        { regex: /^(\d{2})_(\d{2})_(\d{4})$/, separator: "_" }, // dd_MM_yyyy
      ];

      for (const formatConfig of formats) {
        const match = inputDate.match(formatConfig.regex);
        if (match) {
          const [, day, month, year] = match;

          // Validate day and month ranges
          const dayNum = parseInt(day, 10);
          const monthNum = parseInt(month, 10);

          if (dayNum < 1 || dayNum > 31 || monthNum < 1 || monthNum > 12) {
            continue;
          }

          // Always parse and format to dd.MM.yyyy format
          const parsedDate = parse(
            `${day}.${month}.${year}`,
            DATE_FORMAT,
            new Date(),
          );

          if (isValid(parsedDate)) {
            return parsedDate;
          }
        }
      }

      return null;
    },
    [DATE_FORMAT],
  );

  const formatDateToDisplay = useCallback(
    (date: Date | null): string => {
      if (!date || !isValid(date)) {
        return "";
      }
      return format(date, DATE_FORMAT);
    },
    [DATE_FORMAT],
  );

  const parseStringToDate = useCallback(
    (dateString: string | undefined): Date | null => {
      if (!dateString || typeof dateString !== "string") {
        return null;
      }

      const parsedDate = parse(dateString, DATE_FORMAT, new Date());
      return isValid(parsedDate) ? parsedDate : null;
    },
    [DATE_FORMAT],
  );

  const mainValue =
    hasMethods && name
      ? (methods!.getValues(name) as string) || ""
      : internalValue;

  const handleKeyDown = useCallback(() => {
    setIsManualInput(true);
  }, []);

  const updateInputValue = useCallback((newValue: string) => {
    // More reliable way to update the input value
    if (dateRef.current) {
      const instance = dateRef.current as ReactDatePicker & {
        input?: HTMLInputElement;
      };
      if (instance.input) {
        instance.input.value = newValue;
      }
    }
  }, []);

  const handleChangeRaw = useCallback(
    (
      event?: React.KeyboardEvent<HTMLElement> | React.MouseEvent<HTMLElement>,
    ) => {
      if (!isManualInput || !event?.target) {
        setIsManualInput(false);
        return;
      }

      const target = event.target as HTMLInputElement;
      if (!target.value) {
        setIsManualInput(false);
        return;
      }

      let rawValue = target.value.replace(/\D/g, "");

      if (rawValue.length > 2)
        rawValue = rawValue.slice(0, 2) + "." + rawValue.slice(2);
      if (rawValue.length > 5)
        rawValue = rawValue.slice(0, 5) + "." + rawValue.slice(5, 9);

      if (rawValue.length > 10) rawValue = rawValue.slice(0, 10);

      target.value = rawValue;

      if (rawValue.length === 10) {
        const parsedDate = parseDateInput(rawValue);

        if (parsedDate && isValid(parsedDate)) {
          const year = parsedDate.getFullYear();
          if (year < 1900 || year > 2100) {
            updateInputValue(value || "");
          } else {
            if (minDate && parsedDate < minDate) {
              updateInputValue(value || "");
            } else {
              updateInputValue(formatDateToDisplay(parsedDate));
              if (hasMethods && name && methods?.setValue) {
                methods.setValue(name, formatDateToDisplay(parsedDate), {
                  shouldValidate: true,
                });
              } else if (setValue) {
                setValue(formatDateToDisplay(parsedDate));
              }
            }
          }
        } else {
          updateInputValue(value || "");
        }
      }

      setIsManualInput(false);
    },
    [
      isManualInput,
      setValue,
      minDate,
      hasMethods,
      name,
      methods,
      updateInputValue,
      value,
      parseDateInput,
      formatDateToDisplay,
    ],
  );

  const handleBlur = useCallback(
    (event: React.FocusEvent<HTMLInputElement>) => {
      if (!isManualInput || !event?.target?.value) {
        setIsManualInput(false);
        return;
      }

      const inputValue = event.target.value.trim();

      // Process manual input on blur
      if (inputValue.length === 10) {
        const parsedDate = parseDateInput(inputValue);

        if (parsedDate && isValid(parsedDate)) {
          // Check minDate constraint
          if (minDate && parsedDate < minDate) {
            // Reset to previous value or clear - always format as dd.MM.yyyy
            updateInputValue(value || "");
          } else {
            // Update the input field with properly formatted date (dd.MM.yyyy)
            updateInputValue(formatDateToDisplay(parsedDate));
            // Use form methods setValue if available, otherwise use prop setValue
            if (hasMethods && name && methods?.setValue) {
              methods.setValue(name, formatDateToDisplay(parsedDate), {
                shouldValidate: true,
              });
            } else {
              if (setValue) {
                setValue(formatDateToDisplay(parsedDate));
              }
            }
          }
        } else {
          updateInputValue(value || "");
        }
      }

      setIsManualInput(false);
    },
    [
      isManualInput,
      setValue,
      minDate,
      hasMethods,
      name,
      methods,
      updateInputValue,
      value,
      parseDateInput,
      formatDateToDisplay,
    ],
  );

  const handleChange = useCallback(
    (date: Date | null) => {
      if (!date) return;

      const formatted = formatDateToDisplay(date);

      if (hasMethods && name && methods?.setValue) {
        methods.setValue(name, formatted, { shouldValidate: true });
      }

      if (setValue) {
        setValue(formatted);
      }

      if (!hasMethods || !name) {
        setInternalValue(formatted);
      }

      setIsOpen(false);
    },
    [setValue, hasMethods, name, methods, formatDateToDisplay],
  );

  // Handle date selection from calendar (closes on selection)
  // This is called when a date is selected, including when month/year dropdown changes
  // const handleSelect = useCallback(() => {
  //     // When a date is selected (including from dropdown), close the calendar
  //     setIsOpen(false);
  // }, []);

  const handleCalendarOpen = useCallback(() => {
    setIsOpen(true);
  }, []);

  const handleCalendarClose = useCallback(() => {
    setIsOpen(false);
  }, []);


  useClickAway(containerRef as React.RefObject<HTMLElement>, () => {
    if (isOpen) {
      setIsOpen(false);
    }
  });

  useEffect(() => {
    const handleFocusIn = (event: FocusEvent) => {
      const target = event.target as Node | null;
      if (!target) return;

      if (!dateRef.current?.isCalendarOpen()) return;

      if (containerRef.current?.contains(target)) return;

      const popper = document.querySelector(".react-datepicker-popper");
      if (popper?.contains(target)) return;

      dateRef.current?.setOpen(false);
    };

    document.addEventListener("focusin", handleFocusIn);
    return () => document.removeEventListener("focusin", handleFocusIn);
  }, []);

  useEffect(() => {
    if (!hasMethods || !name) {
      setInternalValue(value || "");
    }
  }, [value, hasMethods, name]);

  return {
    methods,
    hasMethods,
    mainValue,
    dateRef,
    containerRef,
    isOpen,
    setIsOpen,
    handleKeyDown,
    handleChangeRaw,
    handleBlur,
    handleChange,
    handleCalendarOpen,
    handleCalendarClose,
    parseStringToDate,
  };
};

export default DatePickerVM;

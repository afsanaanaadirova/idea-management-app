import { Field, Label } from "@headlessui/react";
import CheckboxGroupVM from "./checkbox.vm";
import { CheckboxGroupType } from "./checkbox.type";
import { BaseType } from "@/data/types/base.type";
import { ReactElement, Fragment } from "react";
import { cn } from "@/app/utils/cn";
import CheckboxCustom from "./checkbox";

const CheckboxGroup = <T extends BaseType>({
  data,
  name,
  value,
  onChange,
  render,
  className
}: CheckboxGroupType<T>): ReactElement => {
  const { handleCheck, innerValue } = CheckboxGroupVM({ name, value, onChange, data });

  return (
    <Field className={cn("flex flex-col gap-2", className)}>
      {data.map((box) => {
        const checked = innerValue.includes(box.id);

        return (
          <Fragment key={box.id}>
            {render ? (
              <div
                onClick={() => handleCheck(!checked, box.id)}
                className="cursor-pointer"
              >
                {render(box, checked)}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <CheckboxCustom
                  id={`checkbox-${box.id}`}
                  name={name}
                  checked={checked}
                  onChange={(val: boolean) => handleCheck(val, box.id)}
                  className={cn(
                    "group block size-4 rounded border bg-white data-[checked]:bg-blue-500 cursor-pointer", className
                  )}
                >
                  <svg
                    className="stroke-white opacity-0 group-data-[checked]:opacity-100"
                    viewBox="0 0 14 14"
                    fill="none"
                  >
                    <path
                      d="M3 8L6 11L11 3.5"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </CheckboxCustom>
                {/* <Checkbox
                  id={`checkbox-${box.id}`}
                  name={name}
                  checked={checked}
                  onChange={(val: boolean) => handleCheck(val, box.id)}
                  className={cn(
                    "group block size-4 rounded border bg-white data-[checked]:bg-blue-500 cursor-pointer"
                  )}
                >
                  <svg
                    className="stroke-white opacity-0 group-data-[checked]:opacity-100"
                    viewBox="0 0 14 14"
                    fill="none"
                  >
                    <path
                      d="M3 8L6 11L11 3.5"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Checkbox> */}
                <Label htmlFor={`checkbox-${box.id}`}>{box.name}</Label>
              </div>
            )}
          </Fragment>
        );
      })}
    </Field>
  );
};

export default CheckboxGroup;

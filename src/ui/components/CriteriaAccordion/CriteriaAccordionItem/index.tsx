import Checkbox from "@/ui/shared/Checkbox";
import Input from "@/ui/shared/Input-v1";
import CriteriaAccordionItemVM from "./criteria_ccordion_item.vm";
import { CriteriaItemProps } from "./criteria_ccordion_item";
import { useFormContext } from "react-hook-form";

const CriteriaItem = ({
  id, 
  name,
  title,
  description,
  placeholder,
}: CriteriaItemProps & { id: number }) => {
  const { register } = useFormContext(); 
  const { inputRef, handleCheck, isChecked, height } = CriteriaAccordionItemVM({ name });

  return (
    <div className="flex flex-col gap-3 pb-4 border-b border-gray-200">
      <input type="hidden" {...register(`${name}.id`)} value={id} />
      <div className="flex justify-between gap-3 items-start">
        <div>
          <p className="text-16px600">{title}</p>
          <p className="text-gray-600 text-sm mt-1">{description}</p>
        </div>
        <Checkbox
          name={`${name}.check`}
          checked={isChecked}
          onChange={handleCheck}
        />
      </div>

      <div
        ref={inputRef}
        className="overflow-hidden transition-all duration-300 ease-in-out"
        style={{
          maxHeight: isChecked ? `${height}px` : "0px",
          opacity: isChecked ? 1 : 0,
        }}
      >
        <Input
          name={`${name}.value`}
          placeholder={placeholder ?? "Dəyər daxil edin"}
          className="mt-2"
        />
      </div>
    </div>
  );
};

export default CriteriaItem;

import CriteriaItem from "./CriteriaAccordionItem";
import { ChevronDown } from "@/data/assets/vectors";
import Accordion from "@/ui/shared/Accordion";
import { CriteriaItemType } from "./criteria_accordion";
import { handleError } from "@/app/helpers/handleError";
import { FieldValues, useFormContext, UseFormReturn } from "react-hook-form";

const CriteriaAccordion = ({
  name,
  data,
}: {
  name: string;
  data: CriteriaItemType[];
}) => {
  const methods: UseFormReturn<FieldValues, any, undefined> = useFormContext();
  const hasMethods = methods && methods.formState;
  const { isSubmitSuccessful } = methods.formState;
  return (
    <div className=" rounded-xl border-gray-200">
      <Accordion
        setClose={isSubmitSuccessful}
        accordionButton={(open) => (
          <div className="flex flex-col gap-y-2 text-left">
            <div className={`flex items-center justify-between cursor-pointer select-none bg-gray-50 py-5 px-6 rounded-2xl ${hasMethods && handleError(name, methods) ? "border border-error-700" : ""} `}>
              <div className="flex gap-x-4">
                <h2 className="text-20px600">Kriteriyalar</h2>
                <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs">
                  {data.length}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`w-5 h-5 transition-transform duration-300 ${open ? "rotate-0" : "-rotate-180"
                    }`}
                >
                  <ChevronDown />
                </span>
              </div>
            </div>
            {hasMethods && handleError(name, methods) ? (
              <span role="alert" className="text-error-600">
                {handleError(name, methods)}
              </span>
            ) : null}
          </div>
        )}
        children={
          <div
            className="overflow-hidden transition-[max-height] duration-500 ease-in-out"
          >
            <div className="pt-6 space-y-6">
              {data.map((item, index) => (
                <CriteriaItem
                  key={item.id}
                  {...item}
                  name={`${name}[${index}]`}
                />
              ))}
            </div>
          </div>
        }
      />

    </div>
  );
};

export default CriteriaAccordion;

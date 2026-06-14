import CheckTick from "@/data/assets/vectors/checkTick.svg?react";
import ArrowIcon from "@/data/assets/vectors/arrowIcon.svg?react";
import { MultipleSelectVM } from "./multiple_select.vm";

const MultipleSelect = () => {

    const { multipleDatas, hideOptions, handleOpenOptions, handleSelectList } =
        MultipleSelectVM();
    return (
        <div className="my-6 flex flex-col w-64">
            <div className="relative w-64">s
                <input
                    name="multiple"
                    className="border rounded-xl h-12 w-full pr-10 pl-4"
                />
                <p
                    className="absolute top-1/2 right-3 transform rotate-90 -translate-y-1/2 cursor-pointer"
                    onClick={handleOpenOptions}
                >
                    <ArrowIcon className="h-12" />
                </p>
            </div>

            <ul
                className={`rounded-xl transition-all overflow-hidden mt-1 shadow-xl shadow-zinc-200 ${!hideOptions ? "hidden opacity-0" : "visible opacity-100"
                    }`}
            >
                {multipleDatas.map((m) => (
                    <li
                        key={m.id}
                        onClick={() => handleSelectList(m)}
                        className={`cursor-pointer px-3 h-12 flex items-center border-b last:border-none transition-all ${m.isSelect ? "bg-gray-50 hover:bg-gray-50" : "hover:bg-gray-25"
                            }`}
                    >
                        {m.isSelect && (
                            <span className="mr-2">
                                <CheckTick className="h-4" />
                            </span>
                        )}
                        <span>test1</span>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default MultipleSelect;

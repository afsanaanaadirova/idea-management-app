import { useState } from "react";
import { useFormContext } from "react-hook-form";

export const MultipleSelectVM = () => {
    const [hideOptions, setHideOptions] = useState(false);
    const methods = useFormContext();

    const [multipleDatas, setMultipleDatas] = useState([
        { id: 1, name: "test1", isSelect: false },
        { id: 2, name: "test2", isSelect: false },
        { id: 3, name: "test3", isSelect: false },
        { id: 4, name: "test4", isSelect: false },
    ]);

    const handleOpenOptions = () => {
        setHideOptions((prev) => !prev);
    };

    const handleSelectList = (m: {
        id: number;
        name: string;
        isSelect: boolean;
    }) => {
        const tempData = [...multipleDatas];

        tempData.forEach((item) => {
            if (item.id === m.id) {
                item.isSelect = !item.isSelect;
            }
        });

        methods.setValue("multiple", "asd");

        setMultipleDatas(tempData);
    };
    return { handleOpenOptions, handleSelectList, hideOptions, multipleDatas };
};

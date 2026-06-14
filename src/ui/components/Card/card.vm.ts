import { useMemo } from "react";
import { CardTitleType, CardType } from "./card.type";


export const CardVM = <T>({ cardData }: Pick<CardType<T>, "cardData">) => {
    const getNestedValue = <T>(obj: T, keys?: (string | number)[]) => {
        return keys?.reduce((acc: any, key) => acc?.[key], obj);
    };

    const GetContent = (data: CardTitleType<T>) =>
        useMemo(() => {
            if (cardData && Object.values(cardData).length && data.key) {
                return getNestedValue(cardData, data.key!);
            }
            return "--------";
        }, [data]);

    return { GetContent,getNestedValue };
};

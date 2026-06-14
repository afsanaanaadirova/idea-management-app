import type { ReactNode } from "react";

export type CardTitleType<T> = {
    id?: number;
    name?: string | ReactNode;
    className?: string;
    key?: (string | number)[];
    render?: (data: T, index?: number) => void;
    contentClassName?: string;
    show?: boolean,
};

export type CardType<T> = {
    title?: ReactNode;
    dataTitle: CardTitleType<T>[];
    cardData: T;
    className?: string;
};

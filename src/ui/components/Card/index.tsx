import { cn } from "@/app/utils/cn";
import { CardType } from "./card.type";
import { CardVM } from "./card.vm";


const Card = <T,>({ dataTitle, cardData, title, className }: CardType<T>) => {
    const { GetContent } = CardVM({ cardData });

    return (
        <div className={cn(`w-full h-full rounded-xl overflow-y-auto`, className)}>
            {title && <div className="mb-2">{title}</div>}
            <ul>
                {dataTitle.filter((item) => item.show ?? true).map((dataT, index) => {
                    return (
                        GetContent(dataT) && (
                            <li
                                key={index}
                                className={cn(`flex justify-between items-start py-4 gap-x-6`, dataT.className)}
                            >
                                {dataT.name && typeof dataT.name === "string" ? (
                                    <p className="text-15px400 text-gray-500 w-1/2">{dataT.name}</p>
                                ) : (
                                    dataT.name
                                )}

                                {dataT.render ? dataT.render(cardData!) : GetContent(dataT)}
                            </li>
                        )
                    );
                })}
            </ul>
        </div>
    );
};

export default Card;

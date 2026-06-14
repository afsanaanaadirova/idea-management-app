import { Pill } from "@/ui/shared/Pill"
import { cn } from "@/app/utils/cn";
import { InfoMessageVM } from "./info_message.vm";
import { Props } from "./info_message.type";

export const InfoMessage = ({ status, icon, className }: Props) => {
    const { RenderPill } = InfoMessageVM();

    return (
        <Pill className={cn(
            `p-0`,
            className
        )}>
            <div className={RenderPill[status]?.parent}>
                {icon ?? RenderPill[status]?.icon}
                <p className={RenderPill[status]?.className}>
                    {RenderPill[status]?.text}
                </p>
            </div>
        </Pill>
    )
}
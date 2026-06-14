import { Pill } from "@/ui/shared/Pill"
import { StatusPillVM } from "./status_pill.vm";
import { StatusPillType } from "./status_pill.type";
import { cn } from "@/app/utils/cn";

export const StatusPill = ({ status, className }: StatusPillType) => {
    const { renderingCondition } = StatusPillVM();

    return (
        <Pill className="p-0">
            <div className={cn(renderingCondition[status]?.parent, className)}>
                <p className={renderingCondition[status]?.className}>
                    {renderingCondition[status]?.text}
                </p>
            </div>
        </Pill>
    )
}
import Probabilities from "@/data/utils/Probabilities"

export const StatusPillVM = () => {
    const renderingCondition = Probabilities();

    return {renderingCondition}
}
import { useEffect } from "react";
import { StepperVMType } from "./stepper.type";

export const StepperVM = ({ state, steps, setSteps }: StepperVMType) => {

    const getHandleStepper = () => {
        const stepsTemp = steps?.map((el, index) => {
            const isActive = +index < +state.currentStep;
            const isBackActive = index >= 0 && +index <= +state.currentStep;
            return {
                ...el,
                isActive,
                isBackActive,
            };
        });
        setSteps([...stepsTemp]);
    };

    useEffect(() => {
        getHandleStepper();
    }, [state.currentStep]);

    return {}
}

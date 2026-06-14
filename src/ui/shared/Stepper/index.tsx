import { Fragment } from "react";
import { StepperType } from "./stepper.type";
import { StepperVM } from "./stepper.vm";
import { cn } from "@/app/utils/cn";

export function HeadlessStepper({
    className,
    state,
    steps,
    setSteps,
    handleStepperContent,
}: StepperType) {
    StepperVM({ state, steps, setSteps });

    return (
        <div className="h-full">
            <div className={cn("my-5 flex flex-col gap-3", className)}>
                <ol className="w-full h-5 bg-[#E8EFFB] rounded-lg flex overflow-hidden">
                    {steps?.map((step, index) => (
                        <li
                            key={step.id}
                            className={`relative w-full flex justify-center first:justify-start last:justify-end ${step?.isActive && "bg-[#ADC5F0]"
                                }`}
                        >
                            <p
                                className={`w-5 h-full bg-[#175CD3] rounded-full absolute top-0 z-20`}
                            />

                            <span
                                className={`${index === steps.length - 2 ? "w-[200%]" : "w-[150%]"
                                    } h-full absolute top-0 left-0 z-10 ${step?.isActive && "bg-[#ADC5F0]"
                                    }`}
                            />
                        </li>
                    ))}
                </ol>
                <nav className="hidden md:flex justify-center">
                    {steps?.map((step, index) => (
                        <Fragment key={step.id}>
                            <p
                                key={index}
                                className={`hidden md:block w-full ${step?.isBackActive ? "opacity-100" : "opacity-40"
                                    } text-center first:text-left last:text-right text-950 text-16px500`}
                            >
                                {steps[index].label}
                            </p>
                        </Fragment>
                    ))}
                </nav>
                <nav className="md:hidden flex">
                    {steps?.map((step, index) => (
                        <Fragment key={step.id}>
                            <p
                                key={index}
                                className={`md:hidden block ${step?.isBackActive ? "opacity-100" : "opacity-40"
                                    }  text-16px500`}
                            >
                                {step.isBackActive &&
                                    step.isActive === false &&
                                    steps[index].label}
                            </p>
                        </Fragment>
                    ))}
                </nav>
            </div>
            {handleStepperContent()}
        </div >
    );
}
export default HeadlessStepper;

// ${
//   index === 1 && "left-[calc(0+25%)]"
// } ${index === 2 && "left-[calc(0+25%)]"} ${
//   index === 3 && "left-[calc(0+25%)]"
// }

import { StepperType } from "./stepper.type";

function Stepper({ steps, activeStep }: StepperType) {
    return (
        <div className="flex items-start gap-x-5 w-full">
            {steps.map((step, index) => {
                const isActive = index + 1 === activeStep;
                const isPrev = index < activeStep;

                return (
                    <div
                        key={step.id}
                        className="flex-1 cursor-pointer"
                    >
                        <div
                            className={`h-2 rounded-[34px] transition-all duration-500 ease-in-out
                  ${isActive ? "bg-blue-500 "
                                    : isPrev ? "bg-blue-200 "
                                        : "bg-gray-300"}`}
                        ></div>
                        <div className="mt-2">
                            <h5 className="text-gray-500 text-xs">{step.title}</h5>
                            <h4
                                className={`text-base transition-all duration-500 ease-in-out ${isActive ? "text-gray-900 font-semibold" : "text-gray-500"
                                    }`}
                            >
                                {step.text}
                            </h4>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default Stepper;

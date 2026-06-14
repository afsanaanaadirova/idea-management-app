import { useLayoutEffect } from 'react';
import { useAppDispatch, useAppSelector } from "@/app/hooks/useRedux.ts";
import { Step } from '../store/root/root.type';
import { addStep } from '../store/root/stepperSlice';

export function useStepper(stepsData: Step[]) {
    const dispatch = useAppDispatch();
    const steps = useAppSelector(state => state.stepper.steps);

    useLayoutEffect(() => {
        if (steps.length === 0 && stepsData.length > 0) {
            dispatch(addStep(stepsData));
        }
    }, [dispatch, steps.length, stepsData]);
}
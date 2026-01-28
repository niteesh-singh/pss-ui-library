import React from "react";
import { Stepper, Step, StepLabel, StepperProps } from "@mui/material";

export interface StepItem {
  label: string;
  optional?: boolean;
}

export interface CustomStepperProps extends Omit<StepperProps, "children"> {
  steps: StepItem[];
  activeStep: number;
}

export const CustomStepper: React.FC<CustomStepperProps> = ({
  steps,
  activeStep,
  ...props
}) => {
  return (
    <Stepper activeStep={activeStep} {...props}>
      {steps.map((step, index) => (
        <Step key={index}>
          <StepLabel
            optional={step.optional ? <span>Optional</span> : undefined}
          >
            {step.label}
          </StepLabel>
        </Step>
      ))}
    </Stepper>
  );
};

CustomStepper.displayName = 'CustomStepper';

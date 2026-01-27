import { CustomButton as CustomButtonBase, PrimaryButton as PrimaryButtonBase, SecondaryButton as SecondaryButtonBase, DangerButton as DangerButtonBase, NativeButton as NativeButtonBase } from "./button/CustomButton";
import { CustomStepper as CustomStepperBase } from "./stepper/CustomStepper";
import { CustomAutocomplete as CustomAutocompleteBase } from "./autocomplete/CustomAutocomplete";
import { CustomCheckbox as CustomCheckboxBase } from "./checkbox/CustomCheckbox";
import { CustomRadioGroup as CustomRadioGroupBase } from "./radio/CustomRadioGroup";
import { CustomRating as CustomRatingBase } from "./rating/CustomRating";
import { CustomSelect as CustomSelectBase } from "./select/CustomSelect";
import { CustomSwitch as CustomSwitchBase } from "./switch/CustomSwitch"; 
import { CustomCircularProgress as CustomCIrcularProgressBase, CustomLinearProgress as CustomLinearProgressBase } from "./progress/Progress";
import { CustomTextBox as CustomTextBoxBase } from "./textbox/TextBox";
import { CustomTable as CustomTableBase } from "./table/CustomTable";
import { withTheme } from "../theme/withTheme";

// Wrap components with theme
export const CustomButton = withTheme(CustomButtonBase);
export const PrimaryButton = withTheme(PrimaryButtonBase);
export const SecondaryButton = withTheme(SecondaryButtonBase);
export const DangerButton = withTheme(DangerButtonBase);
export const NativeButton = withTheme(NativeButtonBase);
export const CustomStepper = withTheme(CustomStepperBase);
export const CustomAutocomplete = withTheme(CustomAutocompleteBase);
export const CustomCheckbox = withTheme(CustomCheckboxBase);
export const CustomRadioGroup = withTheme(CustomRadioGroupBase);
export const CustomRating = withTheme(CustomRatingBase);
export const CustomSelect = withTheme(CustomSelectBase);
export const CustomSwitch = withTheme(CustomSwitchBase);
export const CustomCircularProgress = withTheme(CustomCIrcularProgressBase);
export const CustomLinearProgress = withTheme(CustomLinearProgressBase);
export const CustomTextBox = withTheme(CustomTextBoxBase);
export const CustomTable = withTheme(CustomTableBase);

// Export types
export type { CustomButtonProps } from "./button/CustomButton";
export type { CustomStepperProps, StepItem } from "./stepper/CustomStepper";
export type { CustomAutocompleteProps } from "./autocomplete/CustomAutocomplete";
export type { CustomCheckboxProps } from "./checkbox/CustomCheckbox";
export type { CustomRadioGroupProps, RadioOption } from "./radio/CustomRadioGroup";
export type { CustomRatingProps } from "./rating/CustomRating";
export type { CustomSelectProps, SelectOption } from "./select/CustomSelect";
export type { CustomSwitchProps } from "./switch/CustomSwitch";
export type { CustomCircularProgressProps, CustomLinearProgressProps } from "./progress/Progress";
export type { 
  CustomTableProps, 
  ColumnDef, 
  Order, 
  ServerSideConfig, 
  PaginationConfig, 
  SortConfig 
} from "./table/CustomTable";

// Export theme utilities
export { theme } from "../theme/ThemeProvider";
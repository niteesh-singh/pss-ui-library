import React from "react";
import { CircularProgress, CircularProgressProps, LinearProgress, LinearProgressProps } from "@mui/material";

export interface CustomCircularProgressProps extends CircularProgressProps {
  label?: string;
}

export interface CustomLinearProgressProps extends LinearProgressProps {
  label?: string;
}

export const CustomCircularProgress: React.FC<CustomCircularProgressProps> = (props) => {
  return <CircularProgress {...props} />;
};

CustomCircularProgress.displayName = 'CustomCircularProgress';

export const CustomLinearProgress: React.FC<CustomLinearProgressProps> = (props) => {
    return <LinearProgress {...props} />;
};

CustomLinearProgress.displayName = 'CustomLinearProgress';
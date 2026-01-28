import React from "react";
import { Rating, RatingProps } from "@mui/material";

export interface CustomRatingProps extends RatingProps {
  // Add any custom props if needed
}

export const CustomRating: React.FC<CustomRatingProps> = (props) => {
  return <Rating {...props} />;
};

CustomRating.displayName = 'CustomRating';

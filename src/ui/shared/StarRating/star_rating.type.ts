export type StarRatingType = {
  value: number;
  className?: string;
  readOnly?: boolean;
  starSize?: number;
  onChange?: (value: number) => void;
};


import { useState, useId } from "react";
import { StarRatingType } from "./star_rating.type";

const StarRating = ({ value, className, readOnly = false, onChange, starSize = 10 }: StarRatingType) => {
  const totalStars = 5;
  const filledColor = "#2563EB";
  const emptyColor = "#E3E8EF"; // Light gray for empty stars
  const componentId = useId(); // Generate unique ID for this component instance

  const [hoverValue, setHoverValue] = useState<number | null>(null);

  // Clamp value between 0 and 5
  const clampedValue = Math.max(0, Math.min(5, value));

  // Use hover value if available, otherwise use the actual value
  const displayValue = hoverValue !== null ? hoverValue : clampedValue;

  const handleStarClick = (starIndex: number, isLeftHalf: boolean) => {
    if (!readOnly && onChange) {
      const ratingValue = isLeftHalf ? starIndex - 0.5 : starIndex;
      onChange(ratingValue);
    }
  };

  const handleStarMouseMove = (starIndex: number, event: React.MouseEvent<HTMLDivElement>) => {
    if (!readOnly) {
      const rect = event.currentTarget.getBoundingClientRect();
      const clickX = event.clientX - rect.left;
      const isLeftHalf = clickX < rect.width / 2;
      const hoverRating = isLeftHalf ? starIndex - 0.5 : starIndex;
      setHoverValue(hoverRating);
    }
  };

  const handleMouseLeave = () => {
    if (!readOnly) {
      setHoverValue(null);
    }
  };

  return (
    <div
      className={`flex items-center gap-1 ${className || ""} ${!readOnly ? "cursor-pointer" : ""}`}
      onMouseLeave={handleMouseLeave}
    >
      {Array.from({ length: totalStars }, (_, index) => {
        const starIndex = index + 1;
        const floorValue = Math.floor(displayValue);
        const decimalPart = displayValue - floorValue;
        const isFullyFilled = starIndex <= floorValue;
        const isPartiallyFilled = starIndex === floorValue + 1 && decimalPart > 0;
        const fillPercentage = isFullyFilled ? 100 : isPartiallyFilled ? decimalPart * 100 : 0;

        return (
          <div
            key={index}
            className={`relative inline-block size-${starSize}`}
            onMouseMove={(e) => handleStarMouseMove(starIndex, e)}
            onClick={(e) => {
              if (!readOnly) {
                const rect = e.currentTarget.getBoundingClientRect();
                const clickX = e.clientX - rect.left;
                const isLeftHalf = clickX < rect.width / 2;
                handleStarClick(starIndex, isLeftHalf);
              }
            }}
          >
            <svg
              // width="48"
              // height="48"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full transition-colors duration-150"
            >
              <defs>
                <linearGradient id={`gradient-${componentId}-${index}`} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor={filledColor} />
                  <stop offset={`${fillPercentage}%`} stopColor={filledColor} />
                  <stop offset={`${fillPercentage}%`} stopColor={emptyColor} />
                  <stop offset="100%" stopColor={emptyColor} />
                </linearGradient>
              </defs>
              {/* Star with gradient fill */}
              <path
                d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
                fill={fillPercentage === 100 ? filledColor : fillPercentage > 0 ? `url(#gradient-${componentId}-${index})` : emptyColor}
              />
            </svg>
          </div>
        );
      })}
    </div>
  );
};

export default StarRating;


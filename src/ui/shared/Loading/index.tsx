import { twMerge } from "tailwind-merge";

const Loading = ({
  loadingText,
  className,
}: {
  loadingText?: string;
  className?: string;
}) => {
  return (
    <div
      className={twMerge(
        "flex items-center justify-center h-[70vh] flex-col",
        className
      )}
    >
      <div className="animate-spin rounded-full border-t-4 border-blue-500 border-opacity-25 border-solid h-12 w-12"></div>
      {loadingText && <p className="mt-5 text-2xl italic">{loadingText}</p>}
    </div>
  );
};

export default Loading;

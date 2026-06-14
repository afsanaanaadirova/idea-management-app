import { TextAreaVM } from "./textarea.vm";
import { TextareaType } from "./textarea.type";
import { cn } from "@/app/utils/cn";

const TextArea = ({
  label,
  name,
  trailing,
  placeholder,
  className,
  errorMsgClassName,
  isDebounce = true,
  onChange,
  onDebounce,
  ...props
}: TextareaType) => {
  const { reg, methods, hasMethods, innerValue, changeHandler, handleError } = TextAreaVM({
    name,
    onChange,
    isDebounce,
    onDebounce,
    maxLength: props.maxLength,
  });

  return (
    <div className={`w-full relative ${props.maxLength ? "mb-2" : ""}`}>
      <textarea
        aria-label={name}
        id={name}
        placeholder={label ? " " : placeholder}
        className={cn(
          "border border-gray-300 rounded-lg w-full px-4 pt-4 h-full peer text-15px400 resize-none",
          hasMethods && methods.formState.errors[name] && "border-red-500",
          className || ""
        )}
        onChange={changeHandler}
        {...props}
        {...reg}
      />
      {label && (
        <label
          htmlFor={name}
          className="px-3.5 absolute text-14px400 text-gray-500 duration-300 transform -translate-y-1/2 scale-75 top-4 -left-0.5 z-10 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:top-6 peer-focus:left-1 peer-placeholder-shown:-translate-y-1/2 peer-focus:top-4 peer-focus:scale-75"
        >
          {label}
        </label>
      )}
      <div className="cursor-pointer absolute top-5 right-5">{trailing}</div>
      {hasMethods && Object.values(methods.formState.errors).length ? (
        <span role="alert" className={`text-red-500 text-14px400${errorMsgClassName}`}>
          {handleError(name)}
        </span>
      ) : null}
      {!!props.maxLength && (
        <p className="text-16px400 text-gray-500">
          {Math.max(props.maxLength - (innerValue ? innerValue.length : 0), 0)}{" "}
          simvol qalıb
        </p>
      )}
    </div>
  );
};

export default TextArea;

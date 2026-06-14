import { handleError } from "@/app/helpers/handleError";
import type { InputType } from "./input.type";
import { InputVM } from "./input.vm";
import { cn } from "@/app/utils/cn";

const Input = ({
  label,
  leading,
  trailing,
  name,
  type,
  isDebounce = false,
  placeholder,
  className,
  inputWrapperClassname,
  inputInnerClasName,
  onChange,
  onDebounce,
  ref,
  ...props
}: InputType) => {
  const { reg, hasMethods, methods, keyDownHandler, changeHandler } = InputVM({
    name,
    type,
    isDebounce,
    onDebounce,
    onChange,
  });

  return (
    <div
      className={cn(
        "w-full",
        props?.disabled && "cursor-not-allowed select-none",
        className
      )}
    >
      <div
        className={cn(
          props?.disabled ? "bg-gray-100" : "bg-white",
          "relative flex items-center gap-x-4 px-4 border border-gray-200 h-14 rounded-2xl",
          inputWrapperClassname,
          hasMethods && handleError(name, methods)
            ? "border-error-600"
            : "focus-within:border-gray-300"
        )}
      >
        {leading}
        <div className="relative h-full grow">
          <input
            aria-label={name}
            id={name}
            type={type}
            placeholder={label ? " " : placeholder}
            className={cn(
              "size-full peer text-16px400 bg-transparent",
              props?.disabled && "text-gray-500 cursor-not-allowed",
              inputInnerClasName,
              label ? "pt-3" : ""
            )}
            onKeyDown={keyDownHandler}
            onChange={changeHandler}
            ref={ref}
            {...reg}
            {...props}
          />

          {label && (
            <label
              htmlFor={name}
              className={cn(
                "absolute text-16px400 text-gray-500 duration-300 transform -translate-y-1/2 scale-75 top-4 -left-0.5 z-10 origin-left peer-placeholder-shown:scale-100 peer-placeholder-shown:top-1/2  peer-placeholder-shown:-translate-y-1/2 peer-focus:top-4 peer-focus:scale-75",
                props?.disabled && "cursor-not-allowed"
              )}
            >
              {label}
            </label>
          )}
        </div>
        {trailing}
      </div>
      {hasMethods && handleError(name, methods) ? (
        <span role="alert" className="text-error-600">
          {handleError(name, methods)}
        </span>
      ) : null}
    </div>
  );
};

export default Input;

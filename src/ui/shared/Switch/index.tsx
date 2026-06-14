import { Switch } from "@headlessui/react";

export default function SwitchToggle({
  title,
  value,
  onChange,
  className,
}: {
  title: string;
  value:  boolean;
  onChange: (value: boolean) => void;
  className?: string;
  disabled?: boolean;
}) {
  return (
    <div
      className={`flex justify-between p-4 rounded-[10px] bg-gray-50 border border-gray-200 ${className}`}
    >
      <p>{title}</p>
      <Switch
        checked={value}
        onChange={() => onChange(!value)}
        className={`relative rounded-full transition shadow p-2 h-[24px] w-[44px] flex ${
          value  ? "bg-blue-600" : "bg-gray-100"
        } `}
      >
        <span
          className={`absolute top-[9%] left-[6%] block w-[20px] h-[20px] rounded-full transition duration-300 ease-in-out transform ${
            value? "bg-white translate-x-full" : "bg-white"
          }`}
        ></span>
      </Switch>
    </div>
  );
}

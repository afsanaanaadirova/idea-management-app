import { PopoverButton as PopoverButtonHUI } from "@headlessui/react";

const PopoverButton = ({ ...props }) => {
    return (
        <PopoverButtonHUI
            {...props}
            className="w-full h-full" >
            {props.children}
        </PopoverButtonHUI>
    )
}

export default PopoverButton
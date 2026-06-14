// import ReactQuill from "react-quill";
import { TextEditorVM } from "./text_editor.vm";
import { removeTags } from "@/app/utils/removeTags";
import DOMPurify from "dompurify";
import { TextEditorType } from "./text_editor.type";
import "react-quill/dist/quill.snow.css";
import "./style.css";
import { handleError } from "@/app/helpers/handleError";

const TextEditor = ({
    title,
    isDebounce = true,
    name,
    subTitle,
    onChange,
    value,
    maxLength,
}: // ...props
    TextEditorType) => {
    const { methods,
        innerValue,
        // modules,
        styles,
        // handleChange,
        hasError } =
        TextEditorVM({
            name,
            value,
            onChange,
            isDebounce,
        });
    return (
        <div className="w-full">
            {title ||
                (subTitle && (
                    <div className="py-4">
                        <h1 className="text-gray-800 text-20px600">{title}</h1>
                        <p>{subTitle}</p>
                    </div>
                ))}
            {/* <ReactQuill
                id={name}
                value={innerValue}
                theme="snow"
                onChange={handleChange}
                modules={modules}
                {...props}
            /> */}
            {hasError && (
                <span role="alert" className="text-red-500 text-14px400">
                    {handleError(name, methods)}
                </span>
            )}
            <p className="14px600 text-gray-600 mt-[6px]">
                {Math.max(maxLength - removeTags(innerValue).length, 0)} simvol qalıb
            </p>
            <style dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(styles) }} />
        </div>
    );
};

export default TextEditor;

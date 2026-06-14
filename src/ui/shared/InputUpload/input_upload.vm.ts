import { ChangeEvent, useCallback, useEffect, useRef, useState } from "react";
import axios, { AxiosProgressEvent, AxiosRequestConfig, isCancel } from "axios";
import { useParams } from "react-router-dom";
import { FilesType, InputUploadVMType } from "./input_upload.type";
import { useUpdateEffect } from "@/app/hooks/useUpdateEffect";
import {  useFormContext } from "react-hook-form";

const resetFile = { name: "", type: "", loading: 0 };

export const InputUploadVM = ({
  onChange,
  fileName,
  fileUrl,
  name,
//   uploadUrl,
}: InputUploadVMType) => {
  const { id } = useParams();
  // const {
  //     getValues,
  //     setValue,
  //     register,
  //     formState: { errors },
  // }: UseFormReturn<FieldValues, any, undefined> = useFormContext();

  const {
    getValues,
    setValue,
    register,
    formState: { errors },
  } = useFormContext();

  //   const [uploadedFile, setUploadedFile] = useState<FilesType>({
  //     name: fileName || "",
  //     type: fileName?.split(".").reverse()[0] || "",
  //     loading: 0,
  //   });

  const [uploadedFile, setUploadedFile] = useState<FilesType>(() => {
    if (fileName) {
      return {
        name: fileName,
        type: fileName.split(".").reverse()[0] || "",
        loading: 100,
      };
    }
    return resetFile;
  });


  const cancelControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const fetchDataAndSetValues = async () => {
      if (id && fileUrl && fileName) {
        try {
          // MOCKING AXIOS GET - in real app this fetches blob
          // const response = await axios.get(fileUrl, { responseType: "blob" });
          // const file = new File([response.data], fileName);

          // MOCK: Just set a mock object for RHF when in edit mode
          setValue(name, { name: fileName, url: fileUrl });

          setUploadedFile((prevFile) => ({ ...prevFile, loading: 100 }));
        } catch (error) {
          console.error("Fayl endirilərkən səhv baş verdi:", error);
        }
      }
    };
    fetchDataAndSetValues();
  }, [id, fileUrl, fileName, name, setValue]);

//   useEffect(() => {
//     const fetchDataAndSetValues = async () => {
//       try {
//         if (id && fileUrl && fileName) {
//           const response = await axios.get(fileUrl, { responseType: "blob" });
//           const file = new File([response.data], fileName);
//           setValue(name, file);
//         }
//       } catch (error) {
//         console.error(error);
//       }
//     };
//     fetchDataAndSetValues();
//   }, []);



//   useUpdateEffect(() => {
//     if (!getValues(name)) {
//       setUploadedFile(resetFile);
//     }
//   }, [getValues(name)]);

    useUpdateEffect(() => {
        if (!getValues(name)) {
            setUploadedFile(resetFile);
            // CRITICAL IMPROVEMENT: Cancel any ongoing upload if the form value is reset externally
            if (cancelControllerRef.current) {
                cancelControllerRef.current.abort();
                cancelControllerRef.current = null;
            }
        }
    }, [getValues(name)]);


  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files!;
    onChange?.(files);
    const file = files?.[0];
    if (!file) return;

    const [nameWithoutExt, ...rest] = file.name.split(".");
    const fileType = rest.pop();
    const truncatedName =
      nameWithoutExt.length > 12
        ? `${nameWithoutExt.slice(0, 12)}... .${fileType || ""}`
        : file.name;

    const formData = new FormData();
    formData.append("file", file);

    try {
      const option: AxiosRequestConfig<FormData> = {
        onUploadProgress: (progressEvent: AxiosProgressEvent) => {
          const { loaded, total } = progressEvent;
          if (total !== undefined) {
            setUploadedFile((prevFile) => ({
              ...prevFile,
              loading: Math.floor((loaded / total) * 100),
            }));
          }
          if (loaded == total) {
            if (fileType !== undefined) {
              setUploadedFile({
                name: truncatedName,
                type: fileType || "",
                loading: 100,
              });
            } else {
              console.error("File type is undefined");
            }
          }
        },
      };
      await axios.post("url", formData, option);
      setValue(name, file);
    } catch (err) {
      if (isCancel(err)) {
        console.log(err.message);
      }
    }
  };
//    const handleFileChange = async (e) => {
//         const files = e.target.files;
//         onChange?.(files);
//         const file = files?.[0];
//         if (!file) return;

//         // CRITICAL IMPROVEMENT: Cancel previous upload before starting a new one
//         if (cancelControllerRef.current) {
//             cancelControllerRef.current.abort();
//         }
//         // CRITICAL IMPROVEMENT: Create a new Cancel Controller
//         const controller = new AbortController();
//         cancelControllerRef.current = controller;

//         const fileType = file.name.split(".").pop() || "";
//         const truncatedName = file.name.length > 30 
//             ? `${file.name.slice(0, 15)}...${file.name.slice(-10)}` 
//             : file.name;

//         const formData = new FormData();
//         formData.append("file", file);

//         setUploadedFile({ name: truncatedName, type: fileType, loading: 0 });
//         setValue(name, null); // Clear form value until successful upload

//         try {
//             const options = {
//                 signal: controller.signal, // Pass the AbortController signal
//                 onUploadProgress: (progressEvent) => {
//                     const { loaded, total } = progressEvent;
//                     if (total !== undefined) {
//                         const progress = Math.floor((loaded / total) * 100);
//                         setUploadedFile((prevFile) => ({
//                             ...prevFile,
//                             loading: progress,
//                         }));
//                     }
//                 },
//             };

//             // MOCKING AXIOS POST REQUEST
//             // CRITICAL IMPROVEMENT: Use uploadUrl prop
//             // const response = await axios.post(uploadUrl, formData, options);
//             await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate network delay

//             if (controller.signal.aborted) return; // Check if cancelled during the wait

//             setUploadedFile((prevFile) => ({ ...prevFile, loading: 100 }));
//             setValue(name, file); // Set file object to RHF on successful upload
//             cancelControllerRef.current = null; // Clear the controller after success

//         } catch (err) {
//             if (axios.isCancel(err) || err.name === 'AbortError') {
//                 console.log("Fayl yüklənməsi ləğv edildi.");
//             } else {
//                 console.error("Yükləmə zamanı gözlənilməz səhv baş verdi:", err);
//                 setUploadedFile(resetFile);
//                 setValue(name, null);
//             }
//             cancelControllerRef.current = null;
//         }
//     };
//   const removeFile = () => {
//     setUploadedFile(resetFile);
//     setValue(name, "");
//   };
  const removeFile = useCallback(() => {
        setUploadedFile(resetFile);
        setValue(name, null, { shouldValidate: true }); 
        
        if (cancelControllerRef.current) {
            cancelControllerRef.current.abort();
            cancelControllerRef.current = null;
        }
    }, [name, setValue]);

  return {
    errors,
    uploadedFile,
    register,
    handleFileChange,
    removeFile,
  };
};

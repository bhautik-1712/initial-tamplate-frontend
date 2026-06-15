
import { useCallback } from "react";
import { FileRejection, useDropzone } from "react-dropzone";
import Swal from "sweetalert2";
import { Controller, UseFormReturn } from "react-hook-form";
import "./DropZoneHCM.scss";

interface DropZoneHCMProps {
  control: UseFormReturn<any>["control"];
  setValue: UseFormReturn<any>["setValue"];
  clearErrors: UseFormReturn<any>["clearErrors"];
  watch: UseFormReturn<any>["watch"];
  errors: any;
  register: UseFormReturn<any>["register"];
  setError: UseFormReturn<any>["setError"];
  name: string;
  title: string;
}

const DropZoneHCM = ({
  control,
  setValue,
  clearErrors,
  watch,
  errors,
  register,
  setError,
  name,
  title,
}:DropZoneHCMProps) => {
  type OnImageDropType = (
    acceptedFiles: File[],
    rejectedFiles: FileRejection[]
  ) => void;

  const onImageDrop:OnImageDropType = useCallback(
    (acceptedFiles, rejectedFiles) => {
      rejectedFiles.map((e) => {
        if (e.errors.some((e:{code: string}) => e.code === "file-invalid-type")) {
          return Swal.fire({
            icon: "error",
            text: "You can upload only jpg, png, jpeg extension file",
          });
        }
        if (e.errors.some((e:{code: string}) => e.code === "too-many-files")) {
          return Swal.fire({
            icon: "error",
            text: "Maximum 5 images are allowed",
          });
        }
        if (e.errors.some((e:{code: string}) => e.code === "file-too-large")) {
          return Swal.fire({
            icon: "error",
            text: "File should be upto 5 mb",
          });
        }
      });
      if (watch(name)) {
        if ([...watch(name), ...acceptedFiles]?.length > 1) {
          Swal.fire({
            text: "Maximum 1 images are allowed",
          });
        } else {
          setValue(name, [
            ...watch(name),
            ...acceptedFiles,
          ]);
          clearErrors(name);
        }
      } else {
        setValue(name, acceptedFiles);
        clearErrors(name);
      }
    },
    [clearErrors, setValue, watch],
  );

  const imageDropzone = useDropzone({
    accept: {
      "image/jpg": [".jpg"],
      "image/jpeg": [".jpeg"],
      "image/png": [".png"],
    },
    onDrop: onImageDrop,
    maxFiles: 1,
    multiple: false,
    maxSize: 5 * 1024 * 1024,
  });
  const { ...finalProps } = imageDropzone.getInputProps();

  return (
    <>
      <div className="input-group w-full img-or-video-box-wrapper">
        {
          watch(name)?.length > 0 ?
            typeof watch(name) !== "string" ?
              <ul className="event-images uploaded-event-images flex flex-wrap xl:gap-4">
                <label htmlFor={name}>{title}</label>
                {
                  watch(name)?.map((image:Blob|string, index:number) => (
                    <li key={index}>
                      <img
                        src={
                          typeof image === "string"
                            ? image
                            : URL.createObjectURL(image)
                        }
                        width={200}

                      />

                      <i
                        className="icon-cross delete-icon-btn"
                        onClick={() => {
                          setValue(name, null);
                          setError(name, {
                            type: "required",
                            message: "Food category image is required",
                          });
                        }}
                      ></i>
                    </li>
                  ))}
              </ul>
              : <ul className="event-images uploaded-event-images flex flex-wrap xl:gap-4">
                <label htmlFor={name}>{title}</label>
                <li className="event-image-box">
                  <img
                    src={
                      typeof watch(name) === "string"
                        ? watch(name)
                        : URL.createObjectURL(watch(name))
                    }
                    width={200}
                    height={200}
                  />

                  <i
                    className="icon-cross delete-icon-btn"
                    onClick={() => {
                      setError(name, {
                        type: "required",
                        message: "Food category image is required",
                      });
                      setValue(name, null);
                    }}
                  ></i>

                </li>
              </ul>
            : <>
              <label htmlFor={name}>Add Image</label>
              <Controller
                name={name}
                control={control}
                render={() => (
                  <>
                    <div className="img-or-video-box-wrapper">
                      <input
                        id={name}
                        accept="image*"
                        type="file"
                        {...register(name)}
                        {...finalProps}
                      />
                      <div
                        className="event-image-box flex items-center justify-center flex-col"
                        {...imageDropzone.getRootProps()}
                      >
                        <i className="icon-plus"></i>
                        <span>Upload Image</span>
                      </div>
                    </div>
                    <p className="note mt-2 mb-0">
                      <span className="red">Note :</span> You can upload only jpg, png
                or jpeg. We highly recommend the following format: 785px x
                658px. File should not exceed more than 5 MB.
                    </p>
                    {errors?.foodCategoryImage?.message && (
                      <span className="error-msg">
                        {errors?.foodCategoryImage?.message}
                      </span>
                    )}
                  </>
                )}
              />  </>
        }
      </div>
    </>
  );
};

export default DropZoneHCM;

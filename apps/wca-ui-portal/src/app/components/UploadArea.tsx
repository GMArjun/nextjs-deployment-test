"use client";

import { useRef, useState, useCallback, useEffect } from "react";

import { UploadIcon, TrashIcon, DocumentIcon } from "./Icons";

interface FileUploadStatus {
  isUploading: boolean;
  isDeleting: boolean;
  uploadError: string | null;
}

interface UploadAreaProps {
  accept?: string;
  multiple?: boolean;
  maxSize?: number;
  onFileSelect?: (files: File[]) => void;
  fileUploadStatus?: Map<string, FileUploadStatus>;
  onFileRemove?: (fileName: string) => void;
  hasError?: boolean;
  fileType?: string;
}

export const UploadArea: React.FC<UploadAreaProps> = ({
  accept = ".pdf,.doc,.docx,.jpg,.jpeg,.png",
  multiple = true,
  maxSize = 50,
  onFileSelect,
  fileUploadStatus,
  onFileRemove,
  hasError = false,
  fileType = "",
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);

  useEffect(() => {
    if (fileUploadStatus) {
      setUploadedFiles((prev) => {
        // Get all file names from fileUploadStatus
        const statusFileNames = Array.from(fileUploadStatus.keys());

        // Map to File objects, keeping existing files or creating new ones
        const filesFromStatus = statusFileNames.map((fileName) => {
          const existingFile = prev.find((f) => f.name === fileName);
          return (
            existingFile || new File([], fileName, { type: "application/pdf" })
          );
        });

        // Filter out files that have upload errors or are no longer in fileUploadStatus
        return filesFromStatus.filter((file) => {
          const status = fileUploadStatus.get(file.name);
          // Remove files with errors or files not in fileUploadStatus
          if (status?.uploadError) {
            return false;
          }
          // Only keep files that exist in fileUploadStatus
          return status !== undefined;
        });
      });
    }
  }, [fileUploadStatus]);

  const handleFiles = useCallback(
    (files: FileList | null) => {
      if (!files) return;

      const fileArray = Array.from(files);
      const validFiles: File[] = [];
      const errors: string[] = [];

      fileArray.forEach((file) => {
        if (file.size > maxSize * 1024 * 1024) {
          errors.push(`${file.name}: File size must be less than ${maxSize}MB`);
        } else {
          validFiles.push(file);
        }
      });

      if (errors.length > 0) {
        console.error("File validation errors:", errors);
      }

      if (validFiles.length > 0) {
        setUploadedFiles((prev) => [...prev, ...validFiles]);
        onFileSelect?.(validFiles);
      }
    },
    [maxSize, onFileSelect],
  );

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      handleFiles(e.target.files);
      // Reset the input value to allow selecting the same file again
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    },
    [handleFiles],
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragOver(false);
      handleFiles(e.dataTransfer.files);
    },
    [handleFiles],
  );

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const removeFile = (index: number) => {
    setUploadedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div>
      <div
        className={`cursor-pointer rounded-[6px] bg-gxs-nebula-100/30 p-[10px] transition-all duration-200 ${
          isDragOver ? "scale-[1.02] bg-gxs-nebula-100/50" : ""
        } ${
          hasError
            ? "border border-red-500 bg-red-500/10"
            : "border border-gxs-nebula-500"
        }`}
        onClick={handleClick}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="flex flex-col items-center justify-center">
          <h5 className="text-center mb-[10px] text-gxs-nebula-300">
            {fileType}
          </h5>
          <div className="mb-[8px]">
            <UploadIcon width={30} height={30} />
          </div>
          <p className="text-center text-[9px]">
            <span className="font-medium text-gxs-nebula-500">
              Click to upload
            </span>{" "}
            or drag files here
          </p>
        </div>
      </div>

      {/* Uploaded Files List */}
      {uploadedFiles.length > 0 && (
        <div className="mt-[10px] space-y-[3px]">
          {uploadedFiles.map((file, index) => {
            const uploadStatus = fileUploadStatus?.get(file.name);
            const isUploading = uploadStatus?.isUploading ?? false;
            const isDeleting = uploadStatus?.isDeleting ?? false;

            return (
              <div
                key={index}
                className="flex items-center justify-between rounded-[6px] bg-gxs-nebula-500 px-3 py-[5px]"
              >
                <div className="flex min-w-0 flex-1 items-center gap-2">
                  <DocumentIcon />
                  <span className="truncate text-xs font-bold text-gxs-milkyway-500">
                    {file.name}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {isUploading || isDeleting ? (
                    <div className="h-3 w-3 animate-spin rounded-full border-2 border-gxs-milkyway-500 border-t-transparent" />
                  ) : (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (onFileRemove) {
                          onFileRemove(file.name);
                          setUploadedFiles((prev) =>
                            prev.filter((f) => f.name !== file.name),
                          );
                        } else {
                          removeFile(index);
                        }
                      }}
                      className="text-gxs-milkyway-500 transition-opacity hover:opacity-70"
                    >
                      <TrashIcon />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        multiple={multiple}
        accept={accept}
        onChange={handleFileInput}
      />
    </div>
  );
};

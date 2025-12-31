"use client";

import React from "react";

import { UploadArea } from "./UploadArea";

interface FileUploadStatus {
  isUploading: boolean;
  isDeleting: boolean;
  uploadError: string | null;
}

interface UploadContainerProps {
  accept?: string;
  multiple?: boolean;
  maxSize?: number;
  onFileSelect?: (files: File[]) => void;
  onFileRemove?: (fileName: string) => void;
  fileType?: string;
}

export const UploadContainer: React.FC<UploadContainerProps> = ({
  accept,
  multiple,
  maxSize,
  onFileSelect,
  onFileRemove,
  fileType,
}) => {
  return (
    <div className="space-y-[8px] from-gxs-nebula-500 p-[20px] pb-0 text-center">
      <UploadArea
        accept={accept}
        multiple={multiple}
        maxSize={maxSize}
        onFileSelect={onFileSelect}
        onFileRemove={onFileRemove}
        fileType={fileType}
      />
    </div>
  );
};

"use client";

import React, { useState, useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { UploadCloud, File, X, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface FileUploadOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onUpload: (file: File) => Promise<void>;
  title?: string;
  description?: string;
  allowedTypes?: string[]; // Ví dụ: [".pdf", ".png"]
}

export function FileUploadOverlay({
  isOpen,
  onClose,
  onUpload,
  title = "Tải lên tài liệu",
  description = "Kéo thả hoặc chọn tập tin để tải lên hệ thống.",
  allowedTypes = ["*"],
}: FileUploadOverlayProps) {
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (files: FileList | null) => {
    if (files && files[0]) {
      setFile(files[0]);
    }
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFile(e.dataTransfer.files);
  };

  const startUpload = async () => {
    if (!file) return;
    setIsUploading(true);
    try {
      await onUpload(file);
      setFile(null); // Reset sau khi thành công
      onClose();     // Đóng overlay
    } catch (error) {
      console.error("Upload failed", error);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>

        <div
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={onDrop}
          onClick={() => fileInputRef.current?.click()}
          className={cn(
            "mt-4 border-2 border-dashed rounded-xl p-10 transition-all cursor-pointer flex flex-col items-center justify-center gap-3",
            isDragging ? "border-blue-500 bg-blue-50/50" : "border-muted-foreground/20 hover:bg-muted/30",
            file ? "border-green-500 bg-green-50/30" : ""
          )}
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={(e) => handleFile(e.target.files)}
            className="hidden"
            accept={allowedTypes.join(",")}
          />

          {!file ? (
            <>
              <div className="p-3 bg-primary/10 rounded-full">
                <UploadCloud className="h-6 w-6 text-primary" />
              </div>
              <p className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground">Click để chọn</span> hoặc kéo thả
              </p>
            </>
          ) : (
            <div className="flex items-center gap-4 w-full text-left">
              <div className="p-2 bg-blue-500/10 rounded">
                <File className="h-6 w-6 text-blue-600" />
              </div>
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-medium truncate">{file.name}</p>
                <p className="text-xs text-muted-foreground">
                  {(file.size / 1024).toFixed(1)} KB
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={(e) => { e.stopPropagation(); setFile(null); }}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>

        <div className="flex justify-end gap-3 mt-4">
          <Button variant="outline" onClick={onClose} disabled={isUploading}>
            Hủy
          </Button>
          <Button onClick={startUpload} disabled={!file || isUploading}>
            {isUploading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {isUploading ? "Đang xử lý..." : "Tải lên ngay"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
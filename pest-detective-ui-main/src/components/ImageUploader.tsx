import React, { useCallback, useState } from "react";
import { Upload, Image as ImageIcon, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ImageUploaderProps {
  onImageSelect: (file: File, preview: string) => void;
  preview: string | null;
  onClear: () => void;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelect, preview, onClear }) => {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith("image/")) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        onImageSelect(file, e.target?.result as string);
      };
      reader.readAsDataURL(file);
    },
    [onImageSelect]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  if (preview) {
    return (
      <div className="animate-fade-up relative overflow-hidden rounded-xl border-2 border-leaf-light bg-card shadow-md">
        <img
          src={preview}
          alt="Uploaded crop"
          className="h-64 w-full object-contain bg-secondary/30 sm:h-80"
        />
        <button
          onClick={onClear}
          className="absolute right-3 top-3 rounded-full bg-foreground/70 p-1.5 text-primary-foreground transition-colors hover:bg-foreground/90 active:scale-95"
          aria-label="Remove image"
        >
          <X size={16} />
        </button>
      </div>
    );
  }

  return (
    <label
      onDrop={handleDrop}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragOver(true);
      }}
      onDragLeave={() => setIsDragOver(false)}
      className={cn(
        "animate-fade-up flex cursor-pointer flex-col items-center justify-center gap-4 rounded-xl border-2 border-dashed p-12 transition-all duration-300",
        isDragOver
          ? "border-primary bg-leaf-light/60 scale-[1.01]"
          : "border-border bg-card hover:border-primary/50 hover:bg-leaf-light/30"
      )}
    >
      <div className="rounded-full bg-leaf-light p-4">
        <Upload className="h-8 w-8 text-primary" />
      </div>
      <div className="text-center">
        <p className="font-semibold text-foreground">
          Drop your crop image here
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          or click to browse · JPG, PNG up to 10MB
        </p>
      </div>
      <input
        type="file"
        accept="image/*"
        onChange={handleInputChange}
        className="hidden"
      />
    </label>
  );
};

export default ImageUploader;

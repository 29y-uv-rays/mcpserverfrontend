"use client";

import { useState, useRef, useCallback, type FormEvent, type ChangeEvent } from "react";

interface InputBarProps {
  onSendText: (text: string) => void;
  onSendImage: (file: File) => void;
  disabled: boolean;
}

export default function InputBar({ onSendText, onSendImage, disabled }: InputBarProps) {
  const [text, setText] = useState("");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textInputRef = useRef<HTMLInputElement>(null);

  const handleImageSelect = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      return;
    }

    setSelectedFile(file);
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    // Clear text - user can't send both
    setText("");
  }, []);

  const clearImage = useCallback(() => {
    setSelectedFile(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }, [previewUrl]);

  const handleSubmit = useCallback(
    (e: FormEvent) => {
      e.preventDefault();
      if (disabled) return;

      if (selectedFile) {
        onSendImage(selectedFile);
        clearImage();
      } else if (text.trim()) {
        onSendText(text.trim());
        setText("");
      }

      textInputRef.current?.focus();
    },
    [disabled, selectedFile, text, onSendText, onSendImage, clearImage]
  );

  const hasContent = text.trim().length > 0 || selectedFile !== null;

  return (
    <div className="border-t border-border bg-surface/80 backdrop-blur-xl">
      {/* Image Preview Bar */}
      {previewUrl && (
        <div className="px-4 pt-3 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 bg-surface-hover border border-border rounded-xl p-2 pr-3">
            <img
              src={previewUrl}
              alt="Preview"
              className="w-16 h-16 object-cover rounded-lg"
            />
            <div className="flex flex-col">
              <span className="text-xs text-text-secondary truncate max-w-[140px]">
                {selectedFile?.name}
              </span>
              <span className="text-[10px] text-text-muted">
                {selectedFile ? `${(selectedFile.size / 1024).toFixed(1)} KB` : ""}
              </span>
            </div>
            <button
              onClick={clearImage}
              className="ml-1 w-6 h-6 flex items-center justify-center rounded-full hover:bg-surface-active text-text-muted hover:text-text-primary transition-colors"
              title="Remove image"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Input Row */}
      <form onSubmit={handleSubmit} className="flex items-center gap-2 p-3 md:p-4">
        {/* Upload Button */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg,image/jpg"
          onChange={handleImageSelect}
          className="hidden"
          id="image-upload"
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={disabled}
          className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-xl border border-border text-text-muted hover:text-accent hover:border-accent/40 hover:bg-accent/5 transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
          title="Upload an image"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.8}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
        </button>

        {/* Text Input */}
        <input
          ref={textInputRef}
          type="text"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            if (e.target.value && selectedFile) clearImage();
          }}
          placeholder={selectedFile ? "Image selected — press Send" : "Ask a math question..."}
          disabled={disabled || !!selectedFile}
          className="flex-1 h-10 px-4 rounded-xl bg-background border border-border text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          autoComplete="off"
        />

        {/* Send Button */}
        <button
          type="submit"
          disabled={disabled || !hasContent}
          className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-xl bg-accent hover:bg-accent-hover text-white transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-accent shadow-lg shadow-accent/20 hover:shadow-accent/40"
          title="Send message"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 19V5m0 0l-7 7m7-7l7 7"
            />
          </svg>
        </button>
      </form>
    </div>
  );
}

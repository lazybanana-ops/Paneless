import { useRef } from "react";
import { ToolIcon } from "../components/ToolIcon";
import type { IconName } from "../landing/Icon";

export function PdfDropzone({
  icon = "file",
  title,
  description,
  buttonLabel,
  multiple = false,
  disabled = false,
  accept = ".pdf,application/pdf",
  onFiles,
}: {
  icon?: IconName;
  title: string;
  description: string;
  buttonLabel: string;
  multiple?: boolean;
  disabled?: boolean;
  accept?: string;
  onFiles: (files: File[]) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const handleFiles = (files: FileList | File[]) => {
    if (!disabled) onFiles(Array.from(files));
  };

  return (
    <div
      className="editor-dropzone"
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => {
        event.preventDefault();
        handleFiles(event.dataTransfer.files);
      }}
    >
      <ToolIcon name={icon} />
      <h2>{title}</h2>
      <p>{description}</p>
      <input
        ref={input}
        type="file"
        accept={accept}
        multiple={multiple}
        hidden
        disabled={disabled}
        onChange={(event) => {
          if (event.target.files) handleFiles(event.target.files);
          event.target.value = "";
        }}
      />
      <button
        className="button button-primary"
        disabled={disabled}
        onClick={() => input.current?.click()}
      >
        {buttonLabel}
      </button>
    </div>
  );
}

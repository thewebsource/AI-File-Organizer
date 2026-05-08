import React, { useState } from "react";
import { FolderOpen } from "lucide-react";

interface FolderPickerProps {
  onSelect: (path: string) => void;
  disabled?: boolean;
}

const FolderPicker: React.FC<FolderPickerProps> = ({ onSelect, disabled }) => {
  const [path, setPath] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (path.trim()) {
      onSelect(path.trim());
    }
  };

  return (
    <div className="folder-picker">
      <form onSubmit={handleSubmit} className="picker-form">
        <div className="input-group">
          <FolderOpen className="icon" size={20} />
          <input
            type="text"
            value={path}
            onChange={(e) => setPath(e.target.value)}
            placeholder="Enter absolute folder path (e.g., C:\Users\Name\Downloads)"
            disabled={disabled}
            className="path-input"
          />
        </div>
        <button
          type="submit"
          disabled={disabled || !path.trim()}
          className="scan-button"
        >
          Scan Folder
        </button>
      </form>
    </div>
  );
};

export default FolderPicker;

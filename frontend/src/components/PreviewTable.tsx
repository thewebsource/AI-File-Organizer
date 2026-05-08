import React from "react";
import type { ClassifiedFile } from "../api/organizer.api";
import { File, Brain, Settings } from "lucide-react";

interface PreviewTableProps {
  files: ClassifiedFile[];
}

const PreviewTable: React.FC<PreviewTableProps> = ({ files }) => {
  if (files.length === 0)
    return <div className="no-files">No files found in this directory.</div>;

  return (
    <div className="preview-table-container">
      <table className="preview-table">
        <thead>
          <tr>
            <th>File Name</th>
            <th>Extension</th>
            <th>Category</th>
            <th>Method</th>
          </tr>
        </thead>
        <tbody>
          {files.map((file, index) => (
            <tr key={index}>
              <td>
                <div className="file-name-cell">
                  <File size={16} className="file-icon" />
                  <span>{file.name}</span>
                </div>
              </td>
              <td>
                <span className="badge ext">{file.extension}</span>
              </td>
              <td>
                <span className={`badge cat ${file.category.toLowerCase()}`}>
                  {file.category}
                </span>
              </td>
              <td>
                <div className="method-cell">
                  {file.reason === "ai" ? (
                    <span title="Classified by AI">
                      <Brain size={14} className="ai-icon" />
                    </span>
                  ) : (
                    <span title="Classified by Rules">
                      <Settings size={14} className="rule-icon" />
                    </span>
                  )}
                  <span>{file.reason.toUpperCase()}</span>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PreviewTable;

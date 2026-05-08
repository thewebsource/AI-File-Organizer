import React from "react";
import type { OrganizeResponse } from "../api/organizer.api";
import { CheckCircle, AlertTriangle, FileText, Folder } from "lucide-react";

interface SummaryCardProps {
  result: OrganizeResponse;
}

const SummaryCard: React.FC<SummaryCardProps> = ({ result }) => {
  const categories = Object.entries(result.categories).filter(
    ([_, count]) => count > 0
  );

  return (
    <div className="summary-card">
      <div className="summary-header">
        <h3>Organization Summary</h3>
      </div>
      <div className="summary-grid">
        <div className="summary-item">
          <FileText className="summary-icon total" />
          <div className="summary-info">
            <span className="summary-label">Total Scanned</span>
            <span className="summary-value">{result.totalScanned}</span>
          </div>
        </div>
        <div className="summary-item">
          <CheckCircle className="summary-icon success" />
          <div className="summary-info">
            <span className="summary-label">Organized</span>
            <span className="summary-value">
              {Object.values(result.categories).reduce((a, b) => a + b, 0)}
            </span>
          </div>
        </div>
        <div className="summary-item">
          <AlertTriangle className="summary-icon warning" />
          <div className="summary-info">
            <span className="summary-label">Skipped/Errors</span>
            <span className="summary-value">
              {result.skipped + result.errors.length}
            </span>
          </div>
        </div>
      </div>

      <div className="category-breakdown">
        <h4>Category Breakdown</h4>
        <div className="category-list">
          {categories.map(([category, count]) => (
            <div key={category} className="category-item">
              <Folder size={14} />
              <span className="cat-name">{category}</span>
              <span className="cat-count">{count}</span>
            </div>
          ))}
        </div>
      </div>

      {result.errors.length > 0 && (
        <div className="error-list">
          <h4>Errors</h4>
          <ul>
            {result.errors.map((err, i) => (
              <li key={i}>{err}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default SummaryCard;

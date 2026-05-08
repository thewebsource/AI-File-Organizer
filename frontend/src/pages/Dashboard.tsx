import React, { useState } from "react";
import FolderPicker from "../components/FolderPicker";
import PreviewTable from "../components/PreviewTable";
import SummaryCard from "../components/SummaryCard";
import { useOrganizer } from "../hooks/useOrganizer";
import { Layout, Play, RefreshCw, ShieldCheck } from "lucide-react";

const Dashboard: React.FC = () => {
  const { organize, loading, error, result, setResult } = useOrganizer();
  const [currentPath, setCurrentPath] = useState("");

  const handleScan = (path: string) => {
    setCurrentPath(path);
    organize(path, true); // Always dry-run first
  };

  const handleConfirm = () => {
    if (currentPath) {
      organize(currentPath, false); // Execute for real
    }
  };

  const handleReset = () => {
    setResult(null);
    setCurrentPath("");
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="logo-container">
          <Layout className="logo-icon" />
          <h1>AI File Organizer</h1>
        </div>
        <p className="subtitle">Smart, safe, and automated file management</p>
      </header>

      <main className="dashboard-main">
        {!result && !loading && (
          <section className="welcome-section">
            <div className="card intro-card">
              <h2>Select a folder to organize</h2>
              <p>
                We'll scan your files, classify them using AI, and show you a
                preview before moving anything.
              </p>
              <FolderPicker onSelect={handleScan} disabled={loading} />
            </div>
          </section>
        )}

        {loading && (
          <div className="loading-state">
            <RefreshCw className="spinner" size={48} />
            <p>Analyzing files with AI...</p>
          </div>
        )}

        {error && (
          <div className="error-state">
            <p>{error}</p>
            <button onClick={handleReset} className="reset-button">
              Try Again
            </button>
          </div>
        )}

        {result && !loading && (
          <div className="result-view">
            <div className="result-sidebar">
              <SummaryCard result={result} />
              <div className="actions-card">
                <h3>Ready to organize?</h3>
                <p>
                  Files will be moved into category folders within the selected
                  directory.
                </p>
                <div className="action-buttons">
                  <button
                    onClick={handleConfirm}
                    className="confirm-button"
                    disabled={result.preview.length === 0}
                  >
                    <Play size={18} />
                    Confirm & Move
                  </button>
                  <button onClick={handleReset} className="cancel-button">
                    Cancel
                  </button>
                </div>
                <div className="safety-badge">
                  <ShieldCheck size={14} />
                  <span>Safety: No files will be overwritten</span>
                </div>
              </div>
            </div>
            <div className="result-content">
              <div className="content-header">
                <h2>Classification Preview</h2>
                <span className="path-badge">{currentPath}</span>
              </div>
              <PreviewTable files={result.preview} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;

import React, { useState, useEffect } from 'react';
import { AccessibilityReportSystem } from '../utils/accessibilityAI';
import './SocialReporting.css';

const reportSystem = new AccessibilityReportSystem();

function SocialReporting({ location, className = '' }) {
  const [reports, setReports] = useState([]);
  const [showReportForm, setShowReportForm] = useState(false);
  const [newReport, setNewReport] = useState({
    type: 'broken_elevator',
    severity: 'medium',
    description: ''
  });

  useEffect(() => {
    loadReports();
  }, [location]);

  const loadReports = () => {
    const recentReports = reportSystem.getRecentReports(location);
    setReports(recentReports);
  };

  const handleSubmitReport = (e) => {
    e.preventDefault();
    
    const report = reportSystem.submitReport({
      ...newReport,
      location: location
    });

    setReports([report, ...reports]);
    setShowReportForm(false);
    setNewReport({
      type: 'broken_elevator',
      severity: 'medium',
      description: ''
    });

    // Show success message
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance('Your accessibility report has been submitted. Thank you for helping the community!');
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleUpvote = (reportId) => {
    reportSystem.upvoteReport(reportId);
    loadReports();
  };

  const reportTypes = {
    'broken_elevator': { icon: '🛗', label: 'Broken Elevator' },
    'blocked_ramp': { icon: '🚧', label: 'Blocked Ramp' },
    'wet_floor': { icon: '💧', label: 'Wet Floor' },
    'crowded': { icon: '👥', label: 'Very Crowded' },
    'construction': { icon: '⚠️', label: 'Construction' },
    'broken_escalator': { icon: '⚡', label: 'Broken Escalator' },
    'no_accessible_parking': { icon: '🅿️', label: 'No Parking' },
    'poor_lighting': { icon: '💡', label: 'Poor Lighting' },
    'other': { icon: '📍', label: 'Other Issue' }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return '#ff4444';
      case 'high': return '#ff9800';
      case 'medium': return '#ffc107';
      case 'low': return '#00ff88';
      default: return '#94a3b8';
    }
  };

  return (
    <div className={`social-reporting ${className}`}>
      <div className="reporting-header">
        <h3>🌐 Community Accessibility Reports</h3>
        <button 
          className="report-btn"
          onClick={() => setShowReportForm(!showReportForm)}
          aria-label="Report an accessibility issue"
        >
          + Report Issue
        </button>
      </div>

      {showReportForm && (
        <form className="report-form" onSubmit={handleSubmitReport}>
          <h4>Report Accessibility Issue</h4>
          
          <div className="form-group">
            <label htmlFor="report-type">Issue Type</label>
            <select
              id="report-type"
              value={newReport.type}
              onChange={(e) => setNewReport({ ...newReport, type: e.target.value })}
              required
            >
              {Object.entries(reportTypes).map(([key, { label }]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="report-severity">Severity</label>
            <select
              id="report-severity"
              value={newReport.severity}
              onChange={(e) => setNewReport({ ...newReport, severity: e.target.value })}
              required
            >
              <option value="low">Low - Minor inconvenience</option>
              <option value="medium">Medium - Significant issue</option>
              <option value="high">High - Major accessibility barrier</option>
              <option value="critical">Critical - Emergency/dangerous</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="report-description">Description</label>
            <textarea
              id="report-description"
              value={newReport.description}
              onChange={(e) => setNewReport({ ...newReport, description: e.target.value })}
              placeholder="Describe the accessibility issue..."
              rows="3"
              required
            ></textarea>
          </div>

          <div className="form-actions">
            <button type="submit" className="submit-btn">
              📤 Submit Report
            </button>
            <button 
              type="button" 
              className="cancel-btn"
              onClick={() => setShowReportForm(false)}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="reports-list">
        {reports.length === 0 ? (
          <div className="no-reports">
            <p>✨ No accessibility issues reported recently in this area!</p>
            <p className="no-reports-subtitle">Be the first to report any accessibility concerns.</p>
          </div>
        ) : (
          <>
            <div className="reports-count">
              <span>{reports.length} active report{reports.length !== 1 ? 's' : ''}</span>
              <span className="live-updates">● Live Updates</span>
            </div>
            
            {reports.map((report) => {
              const reportType = reportTypes[report.type] || reportTypes['other'];
              const timeAgo = getTimeAgo(report.timestamp);
              
              return (
                <div key={report.id} className="report-item">
                  <div className="report-icon">{reportType.icon}</div>
                  
                  <div className="report-content">
                    <div className="report-header">
                      <h5>{reportType.label}</h5>
                      <span 
                        className="severity-badge"
                        style={{ backgroundColor: getSeverityColor(report.severity) }}
                      >
                        {report.severity}
                      </span>
                    </div>
                    
                    {report.description && (
                      <p className="report-description">{report.description}</p>
                    )}
                    
                    <div className="report-meta">
                      <span className="report-time">🕐 {timeAgo}</span>
                      {report.verified && (
                        <span className="verified-badge">✓ Verified</span>
                      )}
                      <button 
                        className="upvote-btn"
                        onClick={() => handleUpvote(report.id)}
                        aria-label="Upvote this report"
                      >
                        👍 {report.upvotes}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </>
        )}
      </div>

      <div className="reporting-info">
        <span className="info-icon">💡</span>
        <p>
          Help your community by reporting accessibility issues in real-time. 
          Your reports help others plan better routes and alert building managers.
        </p>
      </div>
    </div>
  );
}

function getTimeAgo(timestamp) {
  const now = new Date();
  const past = new Date(timestamp);
  const diffMs = now - past;
  const diffMins = Math.floor(diffMs / 60000);
  
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  
  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays}d ago`;
}

export default SocialReporting;

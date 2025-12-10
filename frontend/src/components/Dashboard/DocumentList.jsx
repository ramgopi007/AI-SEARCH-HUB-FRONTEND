import React from 'react';
import { documentAPI } from '../../services/api';

const DocumentList = ({ documents, onDocumentDeleted }) => {
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this document?')) {
      try {
        await documentAPI.delete(id);
        if (onDocumentDeleted) {
          onDocumentDeleted();
        }
      } catch (error) {
        alert('Failed to delete document');
      }
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'completed':
        return 'status-completed';
      case 'processing':
        return 'status-processing';
      case 'failed':
        return 'status-failed';
      default:
        return '';
    }
  };

  if (documents.length === 0) {
    return (
      <div className="documents-section">
        <h3>My Documents</h3>
        <div className="empty-state">
          <p>No documents uploaded yet. Upload your first document to get started!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="documents-section">
      <h3>My Documents ({documents.length})</h3>
      
      <div className="document-list">
        {documents.map((doc) => (
          <div key={doc._id} className="document-item">
            <div className="document-header">
              <div>
                <div className="document-name">{doc.originalName}</div>
                <div className="document-info">
                  <span>{doc.fileType.toUpperCase()}</span>
                  <span>{formatFileSize(doc.fileSize)}</span>
                  <span>{formatDate(doc.uploadedAt)}</span>
                </div>
              </div>
              <span className={`document-status ${getStatusClass(doc.status)}`}>
                {doc.status}
              </span>
            </div>
            
            <button 
              className="btn-delete" 
              onClick={() => handleDelete(doc._id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DocumentList;
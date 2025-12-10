import React, { useState } from 'react';
import { documentAPI } from '../../services/api';

const UploadDocument = ({ onUploadSuccess }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const validTypes = ['application/pdf', 'text/plain'];
      if (!validTypes.includes(file.type)) {
        setError('Please select a PDF or TXT file');
        setSelectedFile(null);
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        setError('File size must be less than 10MB');
        setSelectedFile(null);
        return;
      }
      setError('');
      setSelectedFile(file);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    
    if (!selectedFile) {
      setError('Please select a file');
      return;
    }

    setUploading(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('document', selectedFile);

      await documentAPI.upload(formData);
      
      setSelectedFile(null);
      // Reset file input
      document.getElementById('fileInput').value = '';
      
      if (onUploadSuccess) {
        onUploadSuccess();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to upload document');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="upload-section">
      <h3>Upload Document</h3>
      
      {error && <div className="error-message">{error}</div>}
      
      <form onSubmit={handleUpload} className="upload-form">
        <div className="file-input-wrapper">
          <input
            id="fileInput"
            type="file"
            accept=".pdf,.txt"
            onChange={handleFileChange}
          />
          <label htmlFor="fileInput" className="file-input-label">
            {selectedFile ? '📄 Change File' : '📁 Select PDF or TXT File'}
          </label>
        </div>
        
        {selectedFile && (
          <div className="selected-file">
            Selected: {selectedFile.name} ({(selectedFile.size / 1024).toFixed(2)} KB)
          </div>
        )}
        
        <button 
          type="submit" 
          className="btn btn-primary"
          disabled={!selectedFile || uploading}
        >
          {uploading ? 'Uploading...' : 'Upload Document'}
        </button>
      </form>
    </div>
  );
};

export default UploadDocument;
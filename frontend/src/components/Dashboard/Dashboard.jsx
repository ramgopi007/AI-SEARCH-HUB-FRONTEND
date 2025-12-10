import React, { useState, useEffect } from 'react';
import { documentAPI, queryAPI } from '../../services/api';
import UploadDocument from './UploadDocument';
import DocumentList from './DocumentList';
import ChatInterface from '../Chat/ChatInterface';
import QueryHistory from '../Chat/QueryHistory';

const Dashboard = () => {
  const [documents, setDocuments] = useState([]);
  const [queries, setQueries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [docsResponse, queriesResponse] = await Promise.all([
        documentAPI.getAll(),
        queryAPI.getHistory()
      ]);
      
      setDocuments(docsResponse.data.documents);
      setQueries(queriesResponse.data.queries);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUploadSuccess = () => {
    fetchData();
  };

  const handleDocumentDeleted = () => {
    fetchData();
  };

  const handleQuerySuccess = () => {
    fetchData();
  };

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  return (
    <div className="dashboard">
      <div className="container">
        <div className="dashboard-header">
          <h2>Dashboard</h2>
          <p>Upload documents and ask questions to get AI-powered answers</p>
        </div>

        <div className="dashboard-grid">
          <UploadDocument onUploadSuccess={handleUploadSuccess} />
          <DocumentList 
            documents={documents} 
            onDocumentDeleted={handleDocumentDeleted}
          />
        </div>

        <ChatInterface onQuerySuccess={handleQuerySuccess} />
        
        <QueryHistory queries={queries} />
      </div>
    </div>
  );
};

export default Dashboard;
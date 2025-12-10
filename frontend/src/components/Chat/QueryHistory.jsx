import React, { useState } from 'react';

const QueryHistory = ({ queries }) => {
  const [expandedQuery, setExpandedQuery] = useState(null);

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const toggleExpand = (queryId) => {
    setExpandedQuery(expandedQuery === queryId ? null : queryId);
  };

  if (queries.length === 0) {
    return (
      <div className="query-history">
        <h3>Query History</h3>
        <div className="empty-state">
          <p>No queries yet. Start by asking a question about your documents!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="query-history">
      <h3>Query History ({queries.length})</h3>
      
      <div className="history-list">
        {queries.map((query) => (
          <div 
            key={query._id} 
            className="history-item"
            onClick={() => toggleExpand(query._id)}
          >
            <div className="history-question">
              Q: {query.question}
            </div>
            <div className="history-date">
              {formatDate(query.createdAt)}
            </div>
            
            {expandedQuery === query._id && (
              <div style={{ marginTop: '15px' }}>
                <div className="query-answer">
                  <strong>Answer:</strong> {query.answer}
                </div>
                
                {query.references && query.references.length > 0 && (
                  <div className="query-references" style={{ marginTop: '15px' }}>
                    <h4>📚 References:</h4>
                    {query.references.map((ref, index) => (
                      <div key={index} className="reference-item">
                        <div className="reference-doc-name">
                          {ref.documentName}
                        </div>
                        <div className="reference-excerpt">
                          "{ref.excerpt}"
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default QueryHistory;
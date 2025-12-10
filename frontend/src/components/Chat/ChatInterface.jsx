import React, { useState } from 'react';
import { queryAPI } from '../../services/api';

const ChatInterface = ({ onQuerySuccess }) => {
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [currentResult, setCurrentResult] = useState(null);
  const [error, setError] = useState('');

  const handleAsk = async (e) => {
    e.preventDefault();
    
    if (!question.trim()) {
      setError('Please enter a question');
      return;
    }

    setLoading(true);
    setError('');
    setCurrentResult(null);

    try {
      const response = await queryAPI.ask(question);
      setCurrentResult(response.data.query);
      setQuestion('');
      
      if (onQuerySuccess) {
        onQuerySuccess();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to process your question');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chat-section">
      <h3>Ask Questions About Your Documents</h3>
      
      {error && <div className="error-message">{error}</div>}
      
      <form onSubmit={handleAsk} className="chat-input-form">
        <input
          type="text"
          className="chat-input"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask a question about your documents..."
          disabled={loading}
        />
        <button 
          type="submit" 
          className="btn-ask"
          disabled={loading || !question.trim()}
        >
          {loading ? 'Processing...' : 'Ask'}
        </button>
      </form>

      {currentResult && (
        <div className="query-result">
          <div className="query-question">
            Q: {currentResult.question}
          </div>
          
          <div className="query-answer">
            <strong>Answer:</strong> {currentResult.answer}
          </div>
          
          {currentResult.references && currentResult.references.length > 0 && (
            <div className="query-references">
              <h4>📚 References:</h4>
              {currentResult.references.map((ref, index) => (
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
  );
};

export default ChatInterface;
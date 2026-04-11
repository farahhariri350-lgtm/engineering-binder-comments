import React, { useState, useMemo } from 'react';
import { useComments } from './hooks/useComments';
import { CommentForm } from './components/CommentForm';
import { CommentCard } from './components/CommentCard';
import { ErrorAlert } from './components/ErrorAlert';
import { LoadingSpinner } from './components/LoadingSpinner'; 
import './App.css';

function App() {
  const { 
    comments, loading, error, isProcessing, setError,
    createComment, updateComment, deleteComment 
  } = useComments();

  const [editingComment, setEditingComment] = useState(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const filteredData = useMemo(() => {
    return comments.filter(c => 
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      c.body.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [comments, searchTerm]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const currentItems = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  if (loading && comments.length === 0) {
    return (
      <div className="app-container">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Engineering Binder</h1>
        <div className="stats-notebook">
          <div className="stat-item">📝 Total: <b>{filteredData.length}</b></div>
          <div className="stat-item">📄 Page: <b>{currentPage}/{totalPages || 1}</b></div>
          {isProcessing && <div className="stat-item sync">🔄 Syncing...</div>}
        </div>
      </header>


      {error && <ErrorAlert message={error} onClose={() => setError(null)} />}

      <div className="toolbar">
        <input 
          type="text" 
          placeholder="Search in binder..." 
          className="search-input"
          value={searchTerm}
          onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
        />
        <button className="btn-add" onClick={() => setShowCreateForm(true)}>+ Add Note</button>
      </div>

      <div className="comments-list">
        {currentItems.length === 0 ? (
          <div className="empty-state">لا توجد ملاحظات مطابقة للبحث.</div>
        ) : (
          currentItems.map((comment, idx) => (
            <CommentCard 
              key={comment.id} 
              comment={comment}
              index={(currentPage - 1) * itemsPerPage + idx + 1}
              onEdit={setEditingComment}
              onDelete={deleteComment}
            />
          ))
        )}
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)} className="page-btn-nav">Prev</button>
          {[...Array(totalPages)].map((_, i) => (
            <button 
              key={i + 1} 
              onClick={() => setCurrentPage(i + 1)} 
              className={`page-btn ${currentPage === i + 1 ? 'active' : ''}`}
            >
              {i + 1}
            </button>
          ))}
          <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)} className="page-btn-nav">Next</button>
        </div>
      )}

      {(showCreateForm || editingComment) && (
        <CommentForm 
          initialData={editingComment}
          isSubmitting={isProcessing}
          onCancel={() => { setShowCreateForm(false); setEditingComment(null); }}
          onSubmit={async (data) => {
            editingComment ? await updateComment(editingComment.id, data) : await createComment(data);
            setShowCreateForm(false); 
            setEditingComment(null);
          }}
        />
      )}
    </div>
  );
}

export default App;
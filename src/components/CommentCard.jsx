import React from 'react';

export const CommentCard = ({ comment, onEdit, onDelete }) => {
 
  if (!comment) return null;

  return (
    <div className="comment-card">
      <div className="comment-header">
        <div className="comment-info">
         
          <h3 className="comment-name">{comment?.name}</h3>
          <span className="comment-email">{comment?.email?.toLowerCase()}</span>
        </div>
        
        <div className="comment-actions">
      
          <button 
            onClick={() => onEdit?.(comment)} 
            className="btn-action edit-btn"
            aria-label="Edit comment"
            title="Edit"
          >
            <span role="img" aria-label="edit">✏️</span>
          </button>

         
          <button 
            onClick={() => onDelete?.(comment.id)} 
            className="btn-action delete-btn"
            aria-label="Delete comment"
            title="Delete"
          >
            <span role="img" aria-label="delete">🗑️</span>
          </button>
        </div>
      </div>

      <div className="comment-body">
     
        <p>{comment?.body}</p>
      </div>
    </div>
  );
};
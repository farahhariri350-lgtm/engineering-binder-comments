import React from 'react';
import { CommentCard } from './CommentCard';

export const CommentList = ({ comments, onEdit, onDelete }) => {
  if (comments.length === 0) {
    return (
      <div className="empty-state">
        <p>No comments yet. Be the first to add one!</p>
      </div>
    );
  }

  return (
    <div className="comments-list">
      <h2>Comments ({comments.length})</h2>
      {comments.map((comment) => (
        <CommentCard
          key={comment.id}
          comment={comment}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};
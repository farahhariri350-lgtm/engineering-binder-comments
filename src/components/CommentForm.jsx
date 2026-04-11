import React, { useState } from 'react';

export const CommentForm = ({ initialData, onSubmit, onCancel, isSubmitting }) => {
  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    email: initialData?.email || '',
    body: initialData?.body || '',
  });
  
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email address';
    if (!formData.body.trim()) newErrors.body = 'Note content cannot be empty';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) onSubmit(formData);
  };

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <h2 style={{ marginBottom: '10px' }}>
          {initialData ? '✏️ Edit Technical Note' : '📝 Add New Note'}
        </h2>
        <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '25px' }}>
          {initialData ? 'Update your existing binder entry' : 'Enter the details to save a new note'}
        </p>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>👤 Name</label>
            <input 
              name="name" 
              placeholder="Enter your name"
              value={formData.name} 
              onChange={e => setFormData({...formData, name: e.target.value})} 
            />
            {errors.name && <small style={{color: '#ef4444', display: 'block', marginTop: '4px'}}>{errors.name}</small>}
          </div>

          <div className="form-group">
            <label>📧 Email Address</label>
            <input 
              name="email" 
              placeholder="engineer@example.com"
              value={formData.email} 
              onChange={e => setFormData({...formData, email: e.target.value})} 
            />
            {errors.email && <small style={{color: '#ef4444', display: 'block', marginTop: '4px'}}>{errors.email}</small>}
          </div>

          <div className="form-group">
            <label>💬 Technical Note</label>
            <textarea 
              rows="4"
              placeholder="Write your technical observations here..."
              value={formData.body} 
              onChange={e => setFormData({...formData, body: e.target.value})} 
            />
            {errors.body && <small style={{color: '#ef4444', display: 'block', marginTop: '4px'}}>{errors.body}</small>}
          </div>

          <div style={{ display: 'flex', gap: '10px', marginTop: '30px' }}>
            <button 
              type="button" 
              onClick={onCancel} 
              className="btn-cancel" 
              style={{ flex: 1, padding: '12px', cursor: 'pointer', borderRadius: '10px', border: '1px solid #e2e8f0', background: '#f8fafc', fontWeight: '600' }}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              disabled={isSubmitting} 
              className="btn-submit" 
              style={{ flex: 2, padding: '12px', background: '#2563eb', color: 'white', border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: '600' }}
            >
              {isSubmitting ? 'Saving...' : (initialData ? 'Update Note' : 'Save Note')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
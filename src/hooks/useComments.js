import { useState, useEffect, useCallback } from 'react';
import { api } from '../services/api';

export const useComments = () => {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(false); 
  const [isProcessing, setIsProcessing] = useState(false); 
  const [error, setError] = useState(null);

 
  const handleError = (err) => {
    const msg = err.response?.data?.message || err.message || 'Something went wrong';
    setError(msg);
    return msg;
  };

  
  const fetchComments = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
    
      const { data } = await api.get('/comments?_limit=50');
      setComments(data);
    } catch (err) {
      handleError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  const createComment = useCallback(async (newComment) => {
    setIsProcessing(true);
    
    const tempId = Date.now();
    const optimisticComment = { ...newComment, id: tempId };

   
    setComments(prev => [optimisticComment, ...prev]);

    try {
      const { data } = await api.post('/comments', newComment);
     
      setComments(prev => prev.map(c => c.id === tempId ? data : c));
      return data;
    } catch (err) {
     
      setComments(prev => prev.filter(c => c.id !== tempId));
      handleError(err);
      throw err;
    } finally {
      setIsProcessing(false);
    }
  }, []);

  
  const updateComment = useCallback(async (id, updatedData) => {
    setIsProcessing(true);
    try {
      const { data } = await api.put(`/comments/${id}`, updatedData);
      setComments(prev => prev.map(c => (c.id === id ? { ...c, ...data } : c)));
      return data;
    } catch (err) {
      handleError(err);
      throw err;
    } finally {
      setIsProcessing(false);
    }
  }, []);

  const deleteComment = useCallback(async (id) => {
    const previousComments = [...comments];
  
    setComments(prev => prev.filter(c => c.id !== id));

    try {
      await api.delete(`/comments/${id}`);
    } catch (err) {
    
      setComments(previousComments);
      handleError(err);
    }
  }, [comments]);

  useEffect(() => {
    fetchComments();
  }, [fetchComments]);

  return {
    comments,
    loading,
    isProcessing, 
    error,
    createComment,
    updateComment,
    deleteComment,
    refresh: fetchComments 
  };
};
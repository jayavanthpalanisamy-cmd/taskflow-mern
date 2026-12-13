import { useCallback, useEffect, useRef, useState } from 'react';
import api from '../api/client.js';

// Loads tasks and exposes create / update / remove helpers
export default function useTasks(filters = {}) {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const latestRequest = useRef(0);

  const filterKey = JSON.stringify(filters);

  const refresh = useCallback(async () => {
    const requestId = ++latestRequest.current;
    setLoading(true);
    try {
      const [taskRes, statRes] = await Promise.all([
        api.get('/tasks', { params: JSON.parse(filterKey) }),
        api.get('/tasks/stats'),
      ]);
      if (requestId !== latestRequest.current) return;
      setTasks(taskRes.data);
      setStats(statRes.data);
      setError('');
    } catch (err) {
      if (requestId === latestRequest.current) {
        setError(err.response?.data?.message || 'Failed to load tasks');
      }
    } finally {
      if (requestId === latestRequest.current) setLoading(false);
    }
  }, [filterKey]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  async function createTask(data) {
    await api.post('/tasks', data);
    await refresh();
  }

  async function updateTask(id, data) {
    await api.put(`/tasks/${id}`, data);
    await refresh();
  }

  async function removeTask(id) {
    await api.delete(`/tasks/${id}`);
    await refresh();
  }

  return { tasks, stats, error, loading, createTask, updateTask, removeTask };
}

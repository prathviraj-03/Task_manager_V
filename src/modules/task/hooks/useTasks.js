import { useState, useEffect, useCallback } from 'react';
import { taskAPI } from '../../../api/task';
import { getErrorMsg } from '../../../utils/helpers';
import toast from 'react-hot-toast';

const useTasks = () => {
  const [tasks, setTasks]         = useState([]);
  const [loading, setLoading]     = useState(true);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0, totalPages: 1 });

  const fetch = useCallback(async (page = 1, limit = 10) => {
    setLoading(true);
    try {
      const { data: res } = await taskAPI.getAll({ page, limit });
      setTasks(res.data || []);
      if (res.pagination) setPagination(res.pagination);
    } catch (err) {
      toast.error(getErrorMsg(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetch(); }, [fetch]);

  const goToPage = (page) => fetch(page, pagination.limit);

  const createTask = async (body) => {
    const { data: res } = await taskAPI.create(body);
    if (res.success) {
      toast.success('Task created');
      await fetch();
    }
    return res;
  };

  const updateTask = async (id, body) => {
    const { data: res } = await taskAPI.update(id, body);
    if (res.success) {
      toast.success('Task updated');
      await fetch();
    }
    return res;
  };

  const deleteTask = async (id) => {
    const { data: res } = await taskAPI.remove(id);
    if (res.success) {
      toast.success('Task deleted');
      setTasks((prev) => prev.filter((t) => t.id !== id));
    }
    return res;
  };

  return { tasks, loading, pagination, goToPage, refresh: fetch, createTask, updateTask, deleteTask };
};

export default useTasks;

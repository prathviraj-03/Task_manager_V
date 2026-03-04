import TaskCard from './TaskCard';
import Loader from '../../../components/common/Loader';

const TaskList = ({ tasks, loading, onEdit, onDelete, onStatusChange }) => {
  if (loading) return <Loader text="Loading tasks…" />;

  if (!tasks.length)
    return (
      <div className="flex flex-col items-center justify-center py-[72px] px-6 text-center">
        <span className="text-[56px] mb-3">📋</span>
        <h3 className="text-lg font-semibold text-text-primary mb-1">No tasks found</h3>
        <p className="text-sm text-text-muted m-0">Create your first task to get started!</p>
      </div>
    );

  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-4">
      {tasks.map((t) => (
        <TaskCard
          key={t.id}
          task={t}
          onEdit={onEdit}
          onDelete={onDelete}
          onStatusChange={onStatusChange}
        />
      ))}
    </div>
  );
};

export default TaskList;

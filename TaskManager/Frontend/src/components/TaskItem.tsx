import React from 'react';

interface TaskItemProps {
  id: number;
  title: string;
  description: string;
  isCompleted: boolean;
  createdAt: string;
  onToggle: (id: number, isCompleted: boolean) => void;
  onDelete: (id: number) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({
  id,
  title,
  description,
  isCompleted,
  createdAt,
  onToggle,
  onDelete
}) => {
  return (
    <div className={`list-group-item task-item ${isCompleted ? 'completed-task' : ''}`}>
      <div className="d-flex justify-content-between align-items-center">
        <div className="form-check">
          <input
            className="form-check-input"
            type="checkbox"
            checked={isCompleted}
            onChange={() => onToggle(id, isCompleted)}
            id={`task-${id}`}
          />
          <label className="form-check-label" htmlFor={`task-${id}`}>
            <div className="ms-2">
              <h5 className="mb-1">{title}</h5>
              <p className="mb-1">{description}</p>
              <small className="text-muted">Created: {new Date(createdAt).toLocaleDateString()}</small>
            </div>
          </label>
        </div>
        <button 
          className="btn btn-sm btn-danger"
          onClick={() => onDelete(id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
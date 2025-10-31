import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { projectsAPI, tasksAPI } from '../services/api';
import TaskItem from '../components/TaskItem';

interface Task {
  id: number;
  title: string;
  description: string;
  isCompleted: boolean;
  createdAt: string;
  projectId: number;
}

interface Project {
  id: number;
  name: string;
  description: string;
  createdAt: string;
  tasks: Task[];
}

const ProjectDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [newTask, setNewTask] = useState({ title: '', description: '' });
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState('all'); // 'all', 'active', 'completed'

  const fetchProject = async () => {
    if (!id) return;
    try {
      const response = await projectsAPI.getProject(id);
      setProject(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load project details');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProject();
  }, [id]);

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;
    try {
      const response = await tasksAPI.createTask(id, newTask.title, newTask.description);
      if (project) {
        setProject({
          ...project,
          tasks: [...project.tasks, response.data]
        });
      }
      setNewTask({ title: '', description: '' });
      setShowForm(false);
    } catch (err) {
      setError('Failed to create task');
    }
  };

  const handleToggleTask = async (taskId: number, isCompleted: boolean) => {
    try {
      const taskToUpdate = project?.tasks.find(t => t.id === taskId);
      if (!taskToUpdate) return;

      const response = await tasksAPI.updateTask(
        taskId, 
        taskToUpdate.title, 
        taskToUpdate.description, 
        !isCompleted
      );
      
      if (project) {
        setProject({
          ...project,
          tasks: project.tasks.map(task => 
            task.id === taskId ? response.data : task
          )
        });
      }
    } catch (err) {
      setError('Failed to update task');
    }
  };

  const handleDeleteTask = async (taskId: number) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await tasksAPI.deleteTask(taskId);
        if (project) {
          setProject({
            ...project,
            tasks: project.tasks.filter(task => task.id !== taskId)
          });
        }
      } catch (err) {
        setError('Failed to delete task');
      }
    }
  };

  const filteredTasks = () => {
    if (!project) return [];
    
    switch (filter) {
      case 'active':
        return project.tasks.filter(task => !task.isCompleted);
      case 'completed':
        return project.tasks.filter(task => task.isCompleted);
      default:
        return project.tasks;
    }
  };

  if (loading) return <div className="text-center mt-5"><div className="spinner-border"></div></div>;
  if (!project) return <div className="alert alert-danger">Project not found</div>;

  return (
    <div>
      <button className="btn btn-outline-secondary mb-3" onClick={() => navigate('/dashboard')}>
        &larr; Back to Dashboard
      </button>

      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2>{project.name}</h2>
          <p className="text-muted">{project.description}</p>
        </div>
        <button 
          className="btn btn-primary" 
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : 'Add Task'}
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {showForm && (
        <div className="card mb-4">
          <div className="card-body">
            <h5 className="card-title">Add New Task</h5>
            <form onSubmit={handleCreateTask}>
              <div className="mb-3">
                <label htmlFor="title" className="form-label">Task Title</label>
                <input
                  type="text"
                  className="form-control"
                  id="title"
                  value={newTask.title}
                  onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                  required
                />
              </div>
              <div className="mb-3">
                <label htmlFor="description" className="form-label">Description</label>
                <textarea
                  className="form-control"
                  id="description"
                  value={newTask.description}
                  onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                  required
                />
              </div>
              <button type="submit" className="btn btn-success">Add Task</button>
            </form>
          </div>
        </div>
      )}

      <div className="mb-3">
        <div className="btn-group">
          <button 
            className={`btn ${filter === 'all' ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button 
            className={`btn ${filter === 'active' ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setFilter('active')}
          >
            Active
          </button>
          <button 
            className={`btn ${filter === 'completed' ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setFilter('completed')}
          >
            Completed
          </button>
        </div>
      </div>

      {filteredTasks().length === 0 ? (
        <div className="alert alert-info">No tasks found. Add your first task!</div>
      ) : (
        <div className="list-group">
          {filteredTasks().map(task => (
            <TaskItem
              key={task.id}
              id={task.id}
              title={task.title}
              description={task.description}
              isCompleted={task.isCompleted}
              createdAt={task.createdAt}
              onToggle={handleToggleTask}
              onDelete={handleDeleteTask}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectDetails;
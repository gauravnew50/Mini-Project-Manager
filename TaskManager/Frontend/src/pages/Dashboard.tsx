import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { projectsAPI } from '../services/api';
import ProjectCard from '../components/ProjectCard';

interface Project {
  id: number;
  name: string;
  description: string;
  createdAt: string;
  tasks: any[];
}

const Dashboard: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [newProject, setNewProject] = useState({ name: '', description: '' });
  const [showForm, setShowForm] = useState(false);

  const fetchProjects = async () => {
    try {
      const response = await projectsAPI.getProjects();
      setProjects(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load projects');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await projectsAPI.createProject(newProject.name, newProject.description);
      setProjects([...projects, response.data]);
      setNewProject({ name: '', description: '' });
      setShowForm(false);
    } catch (err) {
      setError('Failed to create project');
    }
  };

  const handleDeleteProject = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      try {
        await projectsAPI.deleteProject(id);
        setProjects(projects.filter(project => project.id !== id));
      } catch (err) {
        setError('Failed to delete project');
      }
    }
  };

  if (loading) return <div className="text-center mt-5"><div className="spinner-border"></div></div>;

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>My Projects</h2>
        <button 
          className="btn btn-primary" 
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : 'New Project'}
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {showForm && (
        <div className="card mb-4">
          <div className="card-body">
            <h5 className="card-title">Create New Project</h5>
            <form onSubmit={handleCreateProject}>
              <div className="mb-3">
                <label htmlFor="name" className="form-label">Project Name</label>
                <input
                  type="text"
                  className="form-control"
                  id="name"
                  value={newProject.name}
                  onChange={(e) => setNewProject({...newProject, name: e.target.value})}
                  required
                />
              </div>
              <div className="mb-3">
                <label htmlFor="description" className="form-label">Description</label>
                <textarea
                  className="form-control"
                  id="description"
                  value={newProject.description}
                  onChange={(e) => setNewProject({...newProject, description: e.target.value})}
                  required
                />
              </div>
              <button type="submit" className="btn btn-success">Create Project</button>
            </form>
          </div>
        </div>
      )}

      {projects.length === 0 ? (
        <div className="alert alert-info">No projects found. Create your first project!</div>
      ) : (
        <div className="row">
          {projects.map(project => (
            <div key={project.id} className="col-md-4 mb-3">
              <ProjectCard
                id={project.id}
                name={project.name}
                description={project.description}
                createdAt={project.createdAt}
                taskCount={project.tasks.length}
                onDelete={handleDeleteProject}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
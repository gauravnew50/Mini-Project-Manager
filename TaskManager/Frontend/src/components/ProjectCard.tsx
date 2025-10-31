import React from 'react';
import { Link } from 'react-router-dom';

interface ProjectCardProps {
  id: number;
  name: string;
  description: string;
  createdAt: string;
  taskCount: number;
  onDelete: (id: number) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ 
  id, 
  name, 
  description, 
  createdAt, 
  taskCount, 
  onDelete 
}) => {
  return (
    <div className="card project-card mb-3">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start">
          <h5 className="card-title">{name}</h5>
          <button 
            className="btn btn-sm btn-danger" 
            onClick={(e) => {
              e.preventDefault();
              onDelete(id);
            }}
          >
            Delete
          </button>
        </div>
        <p className="card-text">{description}</p>
        <div className="d-flex justify-content-between align-items-center">
          <small className="text-muted">Created: {new Date(createdAt).toLocaleDateString()}</small>
          <span className="badge bg-primary">{taskCount} tasks</span>
        </div>
        <Link to={`/projects/${id}`} className="btn btn-outline-primary mt-2 w-100">
          View Details
        </Link>
      </div>
    </div>
  );
};

export default ProjectCard;
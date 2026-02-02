import React from 'react';
import StatusBadge from './StatusBadge';
import { useNavigate } from 'react-router-dom';

const ProjectCard = ({ project, onDelete, userRole }) => {
  const navigate = useNavigate();

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const handleViewDetails = () => {
    navigate(`/project/${project._id}`);
  };

  return (
    <div className="project-card">
      <div className="card-header">
        <h3>{project.projectTitle}</h3>
        <div className="card-badges">
          <StatusBadge status={project.phase} type="phase" />
          <StatusBadge status={project.approvalStatus} type="approval" />
        </div>
      </div>

      <div className="card-body">
        <div className="info-row">
          <span className="label">Student:</span>
          <span className="value">{project.studentName}</span>
        </div>
        
        <div className="info-row">
          <span className="label">ID:</span>
          <span className="value">{project.studentId}</span>
        </div>
        
        <div className="info-row">
          <span className="label">Branch:</span>
          <span className="value">{project.branch}</span>
        </div>
        
        <div className="info-row">
          <span className="label">Created:</span>
          <span className="value">{formatDate(project.createdAt)}</span>
        </div>

        <p className="description">{project.description}</p>

        {project.guideComments && (
          <div className="guide-comments">
            <strong>Guide Comments:</strong> {project.guideComments}
          </div>
        )}
      </div>

      <div className="card-footer">
        <button className="btn btn-primary" onClick={handleViewDetails}>
          View Details
        </button>
        
        {userRole === 'student' && project.approvalStatus === 'Pending' && (
          <button 
            className="btn btn-danger" 
            onClick={() => onDelete(project._id)}
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;
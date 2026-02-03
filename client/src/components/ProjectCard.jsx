import React from 'react';
import StatusBadge from './StatusBadge';
import { useNavigate } from 'react-router-dom';

const avatarColors = [
  'var(--pastel-purple)',
  'var(--pastel-pink)',
  'var(--pastel-blue)',
  'var(--pastel-peach)',
  'var(--pastel-mint)'
];

const ProjectCard = ({ project, onDelete, userRole }) => {
  const navigate = useNavigate();

  const formatDate = (date) =>
    new Date(date).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });

  return (
    <div className="project-card">
      {/* ── Header ── */}
      <div className="card-header">
        <h3>{project.projectTitle}</h3>
        <div className="card-badges">
          <StatusBadge status={project.phase} type="phase" />
          <StatusBadge status={project.approvalStatus} type="approval" />
        </div>
      </div>

      {/* ── Body ── */}
      <div className="card-body">

        {/* Team block */}
        <div className="team-info">
          <div className="team-name">⌂ {project.teamName}</div>
          <div className="team-members-list">
            {project.teamMembers && project.teamMembers.map((m, i) => (
              <div className="team-member" key={i}>
                <div className="member-avatar" style={{ background: avatarColors[i % avatarColors.length] }}>
                  {m.name.charAt(0).toUpperCase()}
                </div>
                <span className="member-name">{m.name}</span>
                <span className="member-role">{m.role}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Guide block */}
        {project.guide && (
          <div className="guide-info">
            <div className="guide-label">Guide</div>
            <div className="guide-name">{project.guide.name}</div>
            <div className="guide-dept">{project.guide.department}</div>
          </div>
        )}

        {/* Description */}
        <p className="description">{project.description}</p>

        {/* Tech tags */}
        {project.technologies && project.technologies.length > 0 && (
          <div className="tech-stack">
            {project.technologies.map((t, i) => (
              <span className="tech-tag" key={i}>{t}</span>
            ))}
          </div>
        )}

        {/* Guide comments */}
        {project.guideComments && (
          <div className="guide-comments">
            <strong>Guide Comments</strong>
            <span>{project.guideComments}</span>
          </div>
        )}

        {/* Created date */}
        <div className="card-date">Created · {formatDate(project.createdAt)}</div>
      </div>

      {/* ── Footer ── */}
      <div className="card-footer">
        <button className="btn btn-primary" onClick={() => navigate(`/project/${project._id}`)}>
          View Details
        </button>
        {userRole === 'student' && project.approvalStatus === 'Pending' && (
          <button className="btn btn-danger" onClick={() => onDelete(project._id)}>
            Delete
          </button>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;
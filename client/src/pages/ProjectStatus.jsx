import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import StatusBadge from '../components/StatusBadge';
import { projectAPI } from '../services/api';

const avatarColors = [
  'var(--pastel-purple)',
  'var(--pastel-pink)',
  'var(--pastel-blue)',
  'var(--pastel-peach)',
  'var(--pastel-mint)'
];

const PHASES = ['Planning','Design','Development','Testing','Completed'];

const ProjectStatus = ({ userRole, setUserRole }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [newPhase, setNewPhase] = useState('');
  const [updating, setUpdating] = useState(false);

  useEffect(() => { fetchProject(); }, [id]);

  const fetchProject = async () => {
    try {
      const res = await projectAPI.getProject(id);
      setProject(res.data);
      setNewPhase(res.data.phase);
    } catch {
      alert('Project not found');
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdatePhase = async () => {
    try {
      setUpdating(true);
      await projectAPI.updatePhase(id, newPhase);
      await fetchProject();       // refresh
    } catch {
      alert('Failed to update phase');
    } finally {
      setUpdating(false);
    }
  };

  // ── guards ──
  if (loading) return <div className="loading">Loading</div>;
  if (!project) return null;

  return (
    <div>
      <Navbar userRole={userRole} setUserRole={setUserRole} />

      <div className="container">
        <div className="detail-container">

          {/* ── Header ── */}
          <div className="detail-header">
            <h1>{project.projectTitle}</h1>
            <div className="detail-badges">
              <StatusBadge status={project.phase} type="phase" />
              <StatusBadge status={project.approvalStatus} type="approval" />
            </div>
          </div>

          {/* ── Project Info ── */}
          <div className="detail-section">
            <h3>Project Info</h3>
            <div className="info-grid">
              <div className="info-item">
                <span className="label">Branch</span>
                <span className="value">{project.branch}</span>
              </div>
              <div className="info-item">
                <span className="label">Phase</span>
                <span className="value"><StatusBadge status={project.phase} type="phase" /></span>
              </div>
              <div className="info-item">
                <span className="label">Approval</span>
                <span className="value"><StatusBadge status={project.approvalStatus} type="approval" /></span>
              </div>
              <div className="info-item">
                <span className="label">Created</span>
                <span className="value">
                  {new Date(project.createdAt).toLocaleDateString('en-IN', { year:'numeric', month:'short', day:'numeric' })}
                </span>
              </div>
            </div>
          </div>

          {/* ── Description ── */}
          <div className="detail-section">
            <h3>Description</h3>
            <p className="detail-description">{project.description}</p>
          </div>

          {/* ── Technologies ── */}
          {project.technologies && project.technologies.length > 0 && (
            <div className="detail-section">
              <h3>Technologies</h3>
              <div className="tech-stack">
                {project.technologies.map((t, i) => (
                  <span className="tech-tag" key={i}>{t}</span>
                ))}
              </div>
            </div>
          )}

          {/* ── Team ── */}
          <div className="detail-section">
            <h3>Team · {project.teamName}</h3>
            <div className="team-members-grid">
              {project.teamMembers && project.teamMembers.map((m, i) => (
                <div className="team-member-card" key={i}>
                  <div className="member-avatar" style={{ background: avatarColors[i % avatarColors.length], width: 42, height: 42, fontSize: '1rem' }}>
                    {m.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="member-card-info">
                    <div className="member-card-name">{m.name}</div>
                    <div className="member-card-sub">{m.studentId} · {m.email}</div>
                  </div>
                  <span className="member-role">{m.role}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Guide ── */}
          {project.guide && (
            <div className="detail-section">
              <h3>Guide</h3>
              <div className="guide-detail-card">
                <div className="member-avatar" style={{ background: 'var(--pastel-pink)', width: 42, height: 42, fontSize: '1rem' }}>
                  {project.guide.name.charAt(0).toUpperCase()}
                </div>
                <div className="member-card-info">
                  <div className="member-card-name">{project.guide.name}</div>
                  <div className="member-card-sub">
                    {project.guide.department}
                    {project.guide.email && ` · ${project.guide.email}`}
                    {project.guide.phone && ` · ${project.guide.phone}`}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ── Guide Comments ── */}
          {project.guideComments && (
            <div className="detail-section">
              <h3>Guide Comments</h3>
              <div className="guide-comments">
                <span>{project.guideComments}</span>
              </div>
            </div>
          )}

          {/* ── Phase Update (student only, not rejected) ── */}
          {userRole === 'student' && project.approvalStatus !== 'Rejected' && (
            <div className="detail-section">
              <h3>Update Phase</h3>
              <div className="phase-update">
                <select className="form-control" value={newPhase} onChange={e => setNewPhase(e.target.value)}>
                  {PHASES.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
                <button
                  className="btn btn-primary"
                  onClick={handleUpdatePhase}
                  disabled={updating || newPhase === project.phase}
                >
                  {updating ? 'Updating…' : 'Update'}
                </button>
              </div>
            </div>
          )}

          {/* ── Back ── */}
          <div className="form-actions">
            <button className="btn btn-outline" onClick={() => navigate('/dashboard')}>← Back</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectStatus;
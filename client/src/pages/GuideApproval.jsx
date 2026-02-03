import React, { useState, useEffect } from 'react';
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

const GuideApproval = ({ userRole, setUserRole }) => {
  const [projects, setProjects]           = useState([]);
  const [loading,  setLoading]           = useState(true);
  const [selected, setSelected]          = useState(null);   // project opened in modal
  const [decision, setDecision]          = useState('Approved');
  const [comments, setComments]          = useState('');
  const [submitting, setSubmitting]      = useState(false);

  useEffect(() => { fetchProjects(); }, []);

  const fetchProjects = async () => {
    try {
      const res = await projectAPI.getAllProjects();
      setProjects(res.data.filter(p => p.approvalStatus === 'Pending'));
    } catch {
      alert('Failed to fetch projects');
    } finally {
      setLoading(false);
    }
  };

  const closeModal = () => { setSelected(null); setComments(''); setDecision('Approved'); };

  const handleSubmitDecision = async () => {
    try {
      setSubmitting(true);
      await projectAPI.updateApproval(selected._id, {
        approvalStatus: decision,
        guideComments: comments
      });
      closeModal();
      fetchProjects();            // refresh list
    } catch {
      alert('Failed to update approval');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <Navbar userRole={userRole} setUserRole={setUserRole} />

      <div className="container">
        <div className="dashboard-header">
          <h1 className="dashboard-title">Approvals</h1>
          <span className="approval-count-tag">{projects.length} pending</span>
        </div>

        {loading  && <div className="loading">Loading</div>}

        {!loading && projects.length === 0 && (
          <div className="empty-state">
            <div className="empty-state-icon">✓</div>
            <p>All caught up</p>
          </div>
        )}

        {/* ── Cards ── */}
        {!loading && (
          <div className="projects-grid">
            {projects.map(project => (
              <div className="project-card" key={project._id}>
                <div className="card-header">
                  <h3>{project.projectTitle}</h3>
                  <div className="card-badges">
                    <StatusBadge status={project.phase} type="phase" />
                    <StatusBadge status={project.approvalStatus} type="approval" />
                  </div>
                </div>

                <div className="card-body">
                  {/* Team */}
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

                  {/* Guide */}
                  {project.guide && (
                    <div className="guide-info">
                      <div className="guide-label">Guide</div>
                      <div className="guide-name">{project.guide.name}</div>
                      <div className="guide-dept">{project.guide.department}</div>
                    </div>
                  )}

                  <p className="description">{project.description}</p>

                  {/* Tech */}
                  {project.technologies && project.technologies.length > 0 && (
                    <div className="tech-stack">
                      {project.technologies.map((t, i) => (
                        <span className="tech-tag" key={i}>{t}</span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="card-footer">
                  <button className="btn btn-primary" onClick={() => setSelected(project)}>Review</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ── Modal ── */}
      {selected && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2>Review Project</h2>
            <p className="modal-project-title">{selected.projectTitle}</p>
            <p className="modal-team-name">⌂ {selected.teamName}</p>

            <div className="form-group">
              <label>Decision</label>
              <select className="form-control" value={decision} onChange={e => setDecision(e.target.value)}>
                <option value="Approved">Approve</option>
                <option value="Rejected">Reject</option>
                <option value="Needs Revision">Needs Revision</option>
              </select>
            </div>

            <div className="form-group">
              <label>Comments <span className="optional">(optional)</span></label>
              <textarea
                className="form-control"
                rows="3"
                maxLength={500}
                placeholder="Leave feedback for the team…"
                value={comments}
                onChange={e => setComments(e.target.value)}
              />
            </div>

            <div className="form-actions" style={{ marginTop: '1.5rem', paddingTop: 0, borderTop: 'none' }}>
              <button className="btn btn-outline" onClick={closeModal}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSubmitDecision} disabled={submitting}>
                {submitting ? 'Submitting…' : 'Submit Decision'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GuideApproval;
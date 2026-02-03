import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { projectAPI } from '../services/api';

const EMPTY_MEMBER = { studentId: '', name: '', email: '', role: 'Developer' };
const EMPTY_GUIDE  = { name: '', email: '', department: '', phone: '' };

const BRANCHES = ['CSE','IT','ECE','EEE','MECH','CIVIL'];
const ROLES    = ['Team Leader','Developer','Designer','Tester'];
const DEPTS    = ['Computer Science','Information Technology','Electronics','Electrical','Mechanical','Civil'];

const AddProject = ({ userRole, setUserRole }) => {
  const navigate = useNavigate();

  const [projectTitle, setProjectTitle]   = useState('');
  const [description,  setDescription]    = useState('');
  const [branch,       setBranch]         = useState('CSE');
  const [teamName,     setTeamName]       = useState('');
  const [members,      setMembers]        = useState([{ ...EMPTY_MEMBER }]);
  const [guide,        setGuide]          = useState({ ...EMPTY_GUIDE });
  const [techInput,    setTechInput]      = useState('');
  const [technologies, setTechnologies]   = useState([]);

  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState(null);

  // ── member helpers ──
  const addMember = () => {
    if (members.length >= 5) return;
    setMembers(prev => [...prev, { ...EMPTY_MEMBER }]);
  };

  const removeMember = (i) => {
    if (members.length === 1) return;          // keep at least 1
    setMembers(prev => prev.filter((_, idx) => idx !== i));
  };

  const updateMember = (i, field, value) => {
    setMembers(prev =>
      prev.map((m, idx) => (idx === i ? { ...m, [field]: value } : m))
    );
  };

  // ── tech helpers ──
  const addTech = () => {
    const trimmed = techInput.trim();
    if (!trimmed || technologies.includes(trimmed)) return;
    setTechnologies(prev => [...prev, trimmed]);
    setTechInput('');
  };

  const removeTech = (i) => setTechnologies(prev => prev.filter((_, idx) => idx !== i));

  const handleTechKeyDown = (e) => {
    if (e.key === 'Enter') { e.preventDefault(); addTech(); }
  };

  // ── submit ──
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const payload = {
      projectTitle,
      description,
      branch,
      teamName,
      teamMembers: members,
      guide,
      technologies
    };

    try {
      await projectAPI.createProject(payload);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create project');
    } finally {
      setLoading(false);
    }
  };

  // ── render ──
  return (
    <div>
      <Navbar userRole={userRole} setUserRole={setUserRole} />

      <div className="container">
        <form className="form-container" onSubmit={handleSubmit}>

          {error && <div className="error-message">{error}</div>}

          {/* ─── Section 1: Project Info ─── */}
          <div className="form-section">
            <div className="form-section-title">✦ Project Details</div>

            <div className="form-group">
              <label>Project Title</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. Student Project Tracker"
                value={projectTitle}
                onChange={e => setProjectTitle(e.target.value)}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Branch</label>
                <select className="form-control" value={branch} onChange={e => setBranch(e.target.value)} required>
                  {BRANCHES.map(b => <option key={b} value={b}>{b}</option>)}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea
                className="form-control"
                placeholder="What does your project do?"
                value={description}
                onChange={e => setDescription(e.target.value)}
                maxLength={1000}
                required
              />
              <div className="form-hint">{description.length} / 1000 characters</div>
            </div>
          </div>

          {/* ─── Section 2: Team ─── */}
          <div className="form-section">
            <div className="form-section-title">⌂ Team</div>

            <div className="form-group">
              <label>Team Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. Alpha Squad"
                value={teamName}
                onChange={e => setTeamName(e.target.value)}
                required
              />
            </div>

            <label className="members-label">Team Members <span className="members-count">{members.length} / 5</span></label>

            <div className="team-members-section">
              {members.map((m, i) => (
                <div className="team-member-input" key={i}>
                  <div className="member-header">
                    <span className="member-number">Member {i + 1}</span>
                    {members.length > 1 && (
                      <button type="button" className="remove-member-btn" onClick={() => removeMember(i)}>✕ Remove</button>
                    )}
                  </div>

                  <div className="form-row">
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label>Name</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Full name"
                        value={m.name}
                        onChange={e => updateMember(i, 'name', e.target.value)}
                        required
                      />
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label>Student ID</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="e.g. 2021CSE001"
                        value={m.studentId}
                        onChange={e => updateMember(i, 'studentId', e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row" style={{ marginTop: '0.75rem' }}>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label>Email</label>
                      <input
                        type="email"
                        className="form-control"
                        placeholder="student@college.edu"
                        value={m.email}
                        onChange={e => updateMember(i, 'email', e.target.value)}
                        required
                      />
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label>Role</label>
                      <select className="form-control" value={m.role} onChange={e => updateMember(i, 'role', e.target.value)}>
                        {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
                      </select>
                    </div>
                  </div>
                </div>
              ))}

              {members.length < 5 && (
                <button type="button" className="add-member-btn" onClick={addMember}>
                  + Add Member
                </button>
              )}
            </div>
          </div>

          {/* ─── Section 3: Guide ─── */}
          <div className="form-section">
            <div className="form-section-title">📋 Guide Information</div>

            <div className="form-row">
              <div className="form-group">
                <label>Guide Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Prof. Sharma"
                  value={guide.name}
                  onChange={e => setGuide(prev => ({ ...prev, name: e.target.value }))}
                  required
                />
              </div>
              <div className="form-group">
                <label>Department</label>
                <select
                  className="form-control"
                  value={guide.department}
                  onChange={e => setGuide(prev => ({ ...prev, department: e.target.value }))}
                  required
                >
                  <option value="" disabled>Select department</option>
                  {DEPTS.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Guide Email</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="guide@college.edu"
                  value={guide.email}
                  onChange={e => setGuide(prev => ({ ...prev, email: e.target.value }))}
                  required
                />
              </div>
              <div className="form-group">
                <label>Phone <span className="optional">(optional)</span></label>
                <input
                  type="tel"
                  className="form-control"
                  placeholder="9876543210"
                  value={guide.phone}
                  onChange={e => setGuide(prev => ({ ...prev, phone: e.target.value }))}
                />
              </div>
            </div>
          </div>

          {/* ─── Section 4: Technologies ─── */}
          <div className="form-section">
            <div className="form-section-title">⟡ Technologies</div>

            <div className="tech-input-row">
              <input
                type="text"
                className="form-control"
                placeholder="e.g. React"
                value={techInput}
                onChange={e => setTechInput(e.target.value)}
                onKeyDown={handleTechKeyDown}
              />
              <button type="button" className="btn btn-outline" onClick={addTech}>Add</button>
            </div>
            <div className="form-hint">Press Enter or click Add after typing a technology</div>

            {technologies.length > 0 && (
              <div className="tech-tags-preview">
                {technologies.map((t, i) => (
                  <span className="tech-tag-removable" key={i}>
                    {t}
                    <button type="button" className="tech-tag-remove" onClick={() => removeTech(i)}>✕</button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* ─── Submit ─── */}
          <div className="form-actions">
            <button type="button" className="btn btn-outline" onClick={() => navigate('/dashboard')}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Creating…' : 'Create Project'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProject;
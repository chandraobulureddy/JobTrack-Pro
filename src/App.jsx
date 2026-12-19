
import { useEffect, useMemo, useState } from 'react';
import Login from './pages/Login.jsx';
import {
  BriefcaseBusiness, LayoutDashboard, Bell, ChartNoAxesColumn, Settings,
  Search, Plus, MapPin, CalendarDays, Pencil, Trash2,
  X, LogOut, Menu, Filter, Clock3, Target, TrendingUp,
  Mail, Lock, Eye, EyeOff
} from 'lucide-react';

const KEY = 'jobtrack_applications_v1';
const USER_KEY = 'jobtrack_user_v1';

const initialJobs = [
  {
    id: 1,
    company: 'Google',
    role: 'Frontend Developer',
    location: 'Hyderabad, India',
    workplace: 'Hybrid',
    status: 'Interview',
    date: '2026-12-12',
    salaryMin: '12',
    salaryMax: '18',
    url: 'https://careers.google.com',
    recruiter: 'Ananya',
    rounds: 2,
    notes: 'Technical interview scheduled.'
  },
  {
    id: 2,
    company: 'Microsoft',
    role: 'React Developer',
    location: 'Bengaluru, India',
    workplace: 'Remote',
    status: 'Applied',
    date: '2026-12-10',
    salaryMin: '15',
    salaryMax: '22',
    url: 'https://careers.microsoft.com',
    recruiter: '',
    rounds: 0,
    notes: 'Applied through careers portal.'
  },
  {
    id: 3,
    company: 'Infosys',
    role: 'Software Engineer',
    location: 'Pune, India',
    workplace: 'On-site',
    status: 'Offer',
    date: '2026-12-08',
    salaryMin: '6',
    salaryMax: '9',
    url: 'https://career.infosys.com',
    recruiter: 'Rahul',
    rounds: 3,
    notes: 'Offer received.'
  },
  {
    id: 4,
    company: 'Amazon',
    role: 'UI Developer',
    location: 'Hyderabad, India',
    workplace: 'Hybrid',
    status: 'Rejected',
    date: '2026-12-05',
    salaryMin: '10',
    salaryMax: '14',
    url: '',
    recruiter: '',
    rounds: 1,
    notes: ''
  }
];

const stages = ['Applied', 'Interview', 'Offer', 'Rejected', 'Withdrawn'];

const readJobs = () => {
  try {
    const value = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(value) ? value : initialJobs;
  } catch {
    return initialJobs;
  }
};

function App() {
  const [user, setUser] = useState(
    () => localStorage.getItem(USER_KEY) || ''
  );

  const [jobs, setJobs] = useState(readJobs);
  const [page, setPage] = useState('Dashboard');
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All');
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [notice, setNotice] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(jobs));
  }, [jobs]);

  const saveUser = (email) => {
    localStorage.setItem(USER_KEY, email);
    setUser(email);
  };

  const logout = () => {
    localStorage.removeItem(USER_KEY);
    setUser('');
  };

  const filtered = useMemo(
    () =>
      jobs.filter(
        (job) =>
          (filter === 'All' || job.status === filter) &&
          `${job.company} ${job.role} ${job.location}`
            .toLowerCase()
            .includes(query.toLowerCase())
      ),
    [jobs, filter, query]
  );

  if (!user) {
    return <Login onLogin={saveUser} />;
  }

  const counts = stages.reduce((result, stage) => {
    result[stage] = jobs.filter((job) => job.status === stage).length;
    return result;
  }, {});

  const active = counts.Applied + counts.Interview;

  const conversion = jobs.length
    ? Math.round((counts.Offer / jobs.length) * 100)
    : 0;

  const openForm = (job = null) => {
    setEditing(job);
    setModal(true);
  };

  const saveJob = (data) => {
    if (editing) {
      setJobs((previous) =>
        previous.map((job) =>
          job.id === editing.id
            ? { ...data, id: editing.id }
            : job
        )
      );
    } else {
      setJobs((previous) => [
        { ...data, id: Date.now() },
        ...previous
      ]);
    }

    setModal(false);
    setEditing(null);
  };

  const removeJob = (id) => {
    if (
      window.confirm(
        'Delete this application? This action cannot be undone.'
      )
    ) {
      setJobs((previous) =>
        previous.filter((job) => job.id !== id)
      );
    }
  };

  const navItems = [
    ['Dashboard', LayoutDashboard],
    ['Applications', BriefcaseBusiness],
    ['Analytics', ChartNoAxesColumn],
    ['Notifications', Bell]
  ];

  return (
    <div className="app-shell">

      <aside className={`sidebar ${mobileNav ? 'open' : ''}`}>
        <div className="brand">
          <span className="brand-icon">
            <BriefcaseBusiness size={19} />
          </span>

          <span>
            JobTrack <b>Pro</b>
          </span>

          <button
            className="mobile-close"
            onClick={() => setMobileNav(false)}
          >
            <X />
          </button>
        </div>

        <div className="nav-label">WORKSPACE</div>

        <nav>
          {navItems.map(([name, Icon]) => (
            <button
              key={name}
              className={`nav-link ${
                page === name ? 'active' : ''
              }`}
              onClick={() => {
                setPage(name);
                setMobileNav(false);
                setNotice(false);
              }}
            >
              <Icon size={18} />
              <span>{name}</span>

              {name === 'Notifications' && (
                <i className="nav-dot" />
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-tip">
          <div className="tip-icon">
            <Target size={17} />
          </div>

          <b>Focus mode</b>

          <p>
            Small steps every day lead to great opportunities.
          </p>

          <button onClick={() => setPage('Applications')}>
            View applications <span>→</span>
          </button>
        </div>

        <div className="sidebar-bottom">
          <button className="nav-link">
            <Settings size={18} />
            Settings
          </button>

          <div className="user-mini">
            <div className="avatar">
              {user.slice(0, 1).toUpperCase()}
            </div>

            <div>
              <b>{user.split('@')[0]}</b>
              <small>Personal workspace</small>
            </div>

            <button title="Log out" onClick={logout}>
              <LogOut size={17} />
            </button>
          </div>
        </div>
      </aside>

      {mobileNav && (
        <div
          className="scrim"
          onClick={() => setMobileNav(false)}
        />
      )}

      <main className="main-area">
        <header className="topbar">
          <button
            className="mobile-menu"
            onClick={() => setMobileNav(true)}
          >
            <Menu />
          </button>

          <div className="crumb">
            Workspace <span>/</span> <b>{page}</b>
          </div>

          <div className="top-actions">
            <button
              className="icon-btn"
              onClick={() => setNotice(!notice)}
              aria-label="Notifications"
            >
              <Bell size={19} />
              {jobs.length > 0 && <i />}
            </button>

            <div className="profile-avatar">
              {user.slice(0, 1).toUpperCase()}
            </div>
          </div>
        </header>

        {notice && (
          <div className="notice-pop">
            <b>Notifications</b>
            <p>
              You’re all caught up. Keep your applications moving!
            </p>
          </div>
        )}

        <div className="content">

          {page === 'Dashboard' && (
            <Dashboard
              jobs={jobs}
              counts={counts}
              active={active}
              conversion={conversion}
              onAdd={() => openForm()}
              onEdit={openForm}
              onPage={setPage}
            />
          )}

          {page === 'Applications' && (
            <>
              <div className="page-heading">
                <div>
                  <span className="eyebrow">
                    CAREER OPERATIONS
                  </span>

                  <h1>Applications</h1>

                  <p>
                    Keep every opportunity organized in one place.
                  </p>
                </div>

                <button
                  className="primary-btn"
                  onClick={() => openForm()}
                >
                  <Plus size={17} />
                  New application
                </button>
              </div>

              <div className="panel application-panel">
                <Toolbar
                  query={query}
                  setQuery={setQuery}
                  filter={filter}
                  setFilter={setFilter}
                />

                <ApplicationTable
                  jobs={filtered}
                  onEdit={openForm}
                  onDelete={removeJob}
                />
              </div>
            </>
          )}

          {page === 'Analytics' && (
            <Analytics jobs={jobs} counts={counts} />
          )}

          {page === 'Notifications' && (
            <>
              <div className="page-heading">
                <div>
                  <span className="eyebrow">STAY ON TRACK</span>
                  <h1>Notifications</h1>
                  <p>
                    Updates and reminders for your job search.
                  </p>
                </div>
              </div>

              <div className="panel empty-notice">
                <div className="empty-icon">
                  <Bell />
                </div>

                <h3>You're all caught up</h3>

                <p>
                  New interview reminders and application updates
                  will appear here.
                </p>
              </div>
            </>
          )}

        </div>
      </main>

      {modal && (
        <ApplicationModal
          initial={editing}
          onClose={() => {
            setModal(false);
            setEditing(null);
          }}
          onSave={saveJob}
        />
      )}

    </div>
  );
}

function Dashboard({
  jobs,
  counts,
  active,
  conversion,
  onAdd,
  onEdit,
  onPage
}) {
  const total = jobs.length;

  return (
    <>
      <div className="page-heading dashboard-heading">
        <div>
          <span className="eyebrow">CAREER OVERVIEW</span>
          <h1>Hi Hello welcome</h1>
          <p>
            Here’s your job search at a glance. Keep the momentum going.
          </p>
        </div>

        <button className="primary-btn" onClick={onAdd}>
          <Plus size={17} />
          New application
        </button>
      </div>

      <div className="stats-grid">
        <Stat
          title="Total applications"
          value={total}
          sub="All tracked opportunities"
          icon={BriefcaseBusiness}
          tone="blue"
        />

        <Stat
          title="Active interviews"
          value={counts.Interview}
          sub="Conversations in motion"
          icon={CalendarDays}
          tone="purple"
        />

        <Stat
          title="Offers received"
          value={counts.Offer}
          sub="Potential next steps"
          icon={Target}
          tone="green"
        />

        <Stat
          title="Offer conversion"
          value={`${conversion}%`}
          sub="Offers / all applications"
          icon={TrendingUp}
          tone="orange"
        />
      </div>

      <div className="dashboard-grid">

        <section className="panel pipeline-panel">
          <div className="panel-heading">
            <div>
              <h3>Application pipeline</h3>
              <p>Track every opportunity by stage</p>
            </div>

            <button
              className="text-btn"
              onClick={() => onPage('Applications')}
            >
              View all <span>→</span>
            </button>
          </div>

          <div className="pipeline-grid">
            {stages.slice(0, 4).map((stage) => (
              <div className="stage-column" key={stage}>
                <div className="stage-title">
                  <span
                    className={`stage-dot ${stage.toLowerCase()}`}
                  />
                  {stage}
                  <b>{counts[stage]}</b>
                </div>

                {jobs
                  .filter((job) => job.status === stage)
                  .slice(0, 2)
                  .map((job) => (
                    <button
                      className="job-mini"
                      key={job.id}
                      onClick={() => onEdit(job)}
                    >
                      <b>{job.company}</b>
                      <span>{job.role}</span>

                      <small>
                        <MapPin size={12} />
                        {job.location || 'Location not set'}
                      </small>
                    </button>
                  ))}

                {jobs.filter(
                  (job) => job.status === stage
                ).length === 0 && (
                  <div className="stage-empty">
                    No applications yet
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="panel breakdown-panel">
          <div className="panel-heading">
            <div>
              <h3>Stage breakdown</h3>
              <p>Where your applications stand</p>
            </div>
          </div>

          <div className="breakdown-list">
            {stages.map((stage) => (
              <div className="breakdown-row" key={stage}>
                <span
                  className={`stage-dot ${stage.toLowerCase()}`}
                />

                <span>{stage}</span>

                <div className="progress">
                  <i
                    style={{
                      width: `${
                        total
                          ? (counts[stage] / total) * 100
                          : 0
                      }%`
                    }}
                    className={stage.toLowerCase()}
                  />
                </div>

                <b>{counts[stage]}</b>
              </div>
            ))}
          </div>

          <div className="insight">
            <div className="insight-icon">
              <TrendingUp size={17} />
            </div>

            <div>
              <b>Consistency beats intensity.</b>
              <p>
                A small, steady effort keeps your search moving forward.
              </p>
            </div>
          </div>
        </section>

      </div>

      <section className="panel recent-panel">
        <div className="panel-heading">
          <div>
            <h3>Recent applications</h3>
            <p>Your latest job opportunities</p>
          </div>

          <button
            className="text-btn"
            onClick={() => onPage('Applications')}
          >
            See all <span>→</span>
          </button>
        </div>

        <ApplicationTable
          jobs={[...jobs]
            .sort((a, b) => b.date.localeCompare(a.date))
            .slice(0, 5)}
          onEdit={onEdit}
          compact
        />
      </section>
    </>
  );
}

function Stat({ title, value, sub, icon: Icon, tone }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${tone}`}>
        <Icon size={19} />
      </div>

      <div className="stat-title">{title}</div>
      <div className="stat-value">{value}</div>
      <div className="stat-sub">{sub}</div>
    </div>
  );
}

function Toolbar({ query, setQuery, filter, setFilter }) {
  return (
    <div className="toolbar">
      <div className="search-box">
        <Search size={17} />

        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search company, role or location..."
        />
      </div>

      <div className="filter-wrap">
        <Filter size={16} />

        <select
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
        >
          <option>All</option>

          {stages.map((stage) => (
            <option key={stage}>{stage}</option>
          ))}
        </select>
      </div>
    </div>
  );
}

function ApplicationTable({
  jobs,
  onEdit,
  onDelete,
  compact = false
}) {
  if (!jobs.length) {
    return (
      <div className="empty-state">
        <div className="empty-icon">
          <BriefcaseBusiness />
        </div>

        <b>No applications found</b>

        <p>
          Add an application or change your search filters.
        </p>
      </div>
    );
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>COMPANY / ROLE</th>
            <th>LOCATION</th>
            <th>APPLIED DATE</th>
            <th>STATUS</th>
            <th className="actions-head">ACTIONS</th>
          </tr>
        </thead>

        <tbody>
          {jobs.map((job) => (
            <tr key={job.id}>
              <td>
                <div className="company-cell">
                  <div className="company-logo">
                    {job.company.slice(0, 1).toUpperCase()}
                  </div>

                  <div>
                    <b>{job.company}</b>
                    <small>{job.role}</small>
                  </div>
                </div>
              </td>

              <td>
                <span className="location-cell">
                  <MapPin size={13} />
                  {job.location || '—'}
                </span>
              </td>

              <td>
                <span className="date-cell">
                  <CalendarDays size={13} />
                  {job.date || '—'}
                </span>
              </td>

              <td>
                <span
                  className={`status-badge ${job.status.toLowerCase()}`}
                >
                  {job.status}
                </span>
              </td>

              <td>
                <div className="row-actions">
                  <button
                    title="Edit"
                    onClick={() => onEdit(job)}
                  >
                    <Pencil size={15} />
                  </button>

                  {!compact && (
                    <button
                      title="Delete"
                      onClick={() => onDelete(job.id)}
                    >
                      <Trash2 size={15} />
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ApplicationModal({ initial, onClose, onSave }) {
  const [form, setForm] = useState(
    initial || {
      company: '',
      role: '',
      location: '',
      workplace: 'Hybrid',
      status: 'Applied',
      date: new Date().toISOString().slice(0, 10),
      salaryMin: '',
      salaryMax: '',
      url: '',
      recruiter: '',
      rounds: 0,
      notes: ''
    }
  );

  const [error, setError] = useState('');

  const change = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value
    });
  };

  const submit = (event) => {
    event.preventDefault();

    if (!form.company.trim() || !form.role.trim()) {
      setError('Company and job title are required.');
      return;
    }

    onSave(form);
  };

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <form className="modal-card" onSubmit={submit}>
        <div className="modal-head">
          <div>
            <span className="eyebrow">
              {initial ? 'UPDATE OPPORTUNITY' : 'NEW OPPORTUNITY'}
            </span>

            <h2>
              {initial ? 'Edit application' : 'Add application'}
            </h2>

            <p>Keep the important details in one place.</p>
          </div>

          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
          >
            <X />
          </button>
        </div>

        <div className="form-grid">
          <label>
            Company name *
            <input
              name="company"
              value={form.company}
              onChange={change}
              placeholder="e.g. Google"
              required
            />
          </label>

          <label>
            Job title *
            <input
              name="role"
              value={form.role}
              onChange={change}
              placeholder="e.g. React Developer"
              required
            />
          </label>

          <label>
            Location
            <input
              name="location"
              value={form.location}
              onChange={change}
              placeholder="City, Country"
            />
          </label>

          <label>
            Workplace type
            <select
              name="workplace"
              value={form.workplace}
              onChange={change}
            >
              <option>Remote</option>
              <option>Hybrid</option>
              <option>On-site</option>
            </select>
          </label>

          <label>
            Application status
            <select
              name="status"
              value={form.status}
              onChange={change}
            >
              {stages.map((stage) => (
                <option key={stage}>{stage}</option>
              ))}
            </select>
          </label>

          <label>
            Application date
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={change}
            />
          </label>

          <label>
            Minimum salary (LPA)
            <input
              type="number"
              min="0"
              name="salaryMin"
              value={form.salaryMin}
              onChange={change}
              placeholder="e.g. 8"
            />
          </label>

          <label>
            Maximum salary (LPA)
            <input
              type="number"
              min="0"
              name="salaryMax"
              value={form.salaryMax}
              onChange={change}
              placeholder="e.g. 12"
            />
          </label>

          <label>
            Recruiter name
            <input
              name="recruiter"
              value={form.recruiter}
              onChange={change}
              placeholder="Optional"
            />
          </label>

          <label>
            Interview rounds
            <input
              type="number"
              min="0"
              name="rounds"
              value={form.rounds}
              onChange={change}
            />
          </label>

          <label className="span-two">
            Job posting URL
            <input
              type="url"
              name="url"
              value={form.url}
              onChange={change}
              placeholder="https://..."
            />
          </label>

          <label className="span-two">
            Notes
            <textarea
              name="notes"
              value={form.notes}
              onChange={change}
              rows="3"
              placeholder="Add interview details, follow-ups or notes..."
            />
          </label>
        </div>

        {error && <div className="form-error">{error}</div>}

        <div className="modal-actions">
          <button
            type="button"
            className="secondary-btn"
            onClick={onClose}
          >
            Cancel
          </button>

          <button className="primary-btn" type="submit">
            {initial ? 'Save changes' : 'Add application'}
          </button>
        </div>
      </form>
    </div>
  );
}

function Analytics({ jobs, counts }) {
  const total = jobs.length;

  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">INSIGHTS</span>
          <h1>Analytics</h1>
          <p>A clear view of your job search progress.</p>
        </div>
      </div>

      <div className="stats-grid">
        <Stat
          title="Applications"
          value={total}
          sub="Total opportunities"
          icon={BriefcaseBusiness}
          tone="blue"
        />

        <Stat
          title="Interview rate"
          value={`${
            total
              ? Math.round((counts.Interview / total) * 100)
              : 0
          }%`}
          sub="Currently interviewing"
          icon={CalendarDays}
          tone="purple"
        />

        <Stat
          title="Offer rate"
          value={`${
            total
              ? Math.round((counts.Offer / total) * 100)
              : 0
          }%`}
          sub="Offers received"
          icon={Target}
          tone="green"
        />

        <Stat
          title="In progress"
          value={counts.Applied + counts.Interview}
          sub="Applied or interviewing"
          icon={Clock3}
          tone="orange"
        />
      </div>

      <div className="panel analytics-panel">
        <div className="panel-heading">
          <div>
            <h3>Application status</h3>
            <p>Distribution across all stages</p>
          </div>
        </div>

        {stages.map((stage) => (
          <div className="analytics-row" key={stage}>
            <span>{stage}</span>

            <div className="progress">
              <i
                className={stage.toLowerCase()}
                style={{
                  width: `${
                    total
                      ? (counts[stage] / total) * 100
                      : 0
                  }%`
                }}
              />
            </div>

            <b>{counts[stage]}</b>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;

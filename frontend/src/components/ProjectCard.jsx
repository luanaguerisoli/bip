import { useState } from 'react';
import { Link } from 'react-router-dom';

function formatDate(value) {
  if (!value) {
    return 'Date unavailable';
  }

  return new Intl.DateTimeFormat('en', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value));
}

function getCurrentUser() {
  if (typeof window === 'undefined') return { email: 'you@poalab.com', name: 'You' };

  try {
    const stored = window.localStorage.getItem('poalab-current-user');
    return stored ? JSON.parse(stored) : { email: 'you@poalab.com', name: 'You' };
  } catch {
    return { email: 'you@poalab.com', name: 'You' };
  }
}

function isOwnedByCurrentUser(project) {
  const currentUser = getCurrentUser();
  return Boolean(
    project.isOwner || project.ownerEmail === currentUser.email || project.ownerName === currentUser.name,
  );
}

export default function ProjectCard({ project, onAction }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const ownedByCurrentUser = isOwnedByCurrentUser(project);

  function handleAction(action) {
    onAction?.(project.id, action);
    setIsMenuOpen(false);
  }

  return (
    <article className="card project-card">
      <div className="card-header">
        <span className={`status-pill ${project.status === 'FINISHED' ? 'finished' : ''}`}>
          {project.status === 'FINISHED' ? 'Finished' : 'Current'}
        </span>

        {onAction ? (
          <div className="card-menu">
            <button
              className="icon-button"
              type="button"
              aria-label={`Open actions for ${project.title}`}
              onClick={() => setIsMenuOpen((current) => !current)}
            >
              ⋯
            </button>

            {isMenuOpen ? (
              <div className="card-menu-popup" role="menu">
                {ownedByCurrentUser ? (
                  <>
                    {project.status !== 'FINISHED' ? (
                      <button type="button" role="menuitem" onClick={() => handleAction('finished')}>
                        Mark as finished
                      </button>
                    ) : null}
                    <button type="button" role="menuitem" onClick={() => handleAction('delete')}>
                      Delete project
                    </button>
                  </>
                ) : null}
                <button type="button" role="menuitem" onClick={() => handleAction('fork')}>
                  Fork project
                </button>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>

      <h2>{project.title}</h2>
      <p>{project.description}</p>
      <p className="card-date">Created {formatDate(project.createdAt)}</p>
      <p className="card-meta">
        <span>Owner: {project.ownerName || project.owner?.name || 'Unknown'}</span>
        <span>{project.updateCount ?? 0} updates</span>
      </p>
      <Link className="primary-button" to={`/project/${project.id}`}>
        View project
      </Link>
    </article>
  );
}
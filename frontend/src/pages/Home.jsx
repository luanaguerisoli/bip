import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard';
import { getProjects } from '../services/api';

const STORAGE_KEY = 'poalab-projects';
const CURRENT_USER_KEY = 'poalab-current-user';
const DEFAULT_USER = { email: 'you@poalab.com', name: 'You' };

function getCurrentUser() {
  if (typeof window === 'undefined') return DEFAULT_USER;

  try {
    const stored = window.localStorage.getItem(CURRENT_USER_KEY);
    return stored ? JSON.parse(stored) : DEFAULT_USER;
  } catch {
    return DEFAULT_USER;
  }
}

function normalizeProject(project) {
  const currentUser = getCurrentUser();

  return {
    ...project,
    status: project.status ?? 'ACTIVE',
    ownerName: project.ownerName ?? project.owner?.name ?? '',
    ownerEmail: project.ownerEmail ?? project.owner?.email ?? '',
    isOwner: Boolean(
      project.isOwner || project.ownerEmail === currentUser.email || project.ownerName === currentUser.name,
    ),
  };
}

function readStoredProjects() {
  if (typeof window === 'undefined') {
    return [];
  }

  try {
    const storedValue = window.localStorage.getItem(STORAGE_KEY);
    return storedValue ? JSON.parse(storedValue) : [];
  } catch {
    return [];
  }
}

function writeStoredProjects(projects) {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
}

export default function Home() {
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function loadProjects() {
      try {
        setErrorMessage('');
        const data = await getProjects();
        if (isMounted) {
          const normalizedProjects = (Array.isArray(data) ? data : []).map(normalizeProject);
          const storedProjects = readStoredProjects();
          const mergedProjects = normalizedProjects.map((project) => {
            const storedProject = storedProjects.find((item) => String(item.id) === String(project.id));
            return storedProject ? { ...project, ...storedProject } : project;
          });

          setProjects(mergedProjects);
          writeStoredProjects(mergedProjects);
        }
      } catch (error) {
        if (isMounted) {
          const storedProjects = readStoredProjects();
          setProjects(storedProjects);
          setErrorMessage(error.message || 'Could not load projects.');
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadProjects();

    return () => {
      isMounted = false;
    };
  }, []);

  function handleProjectAction(projectId, action) {
    setProjects((currentProjects) => {
      let nextProjects = currentProjects;

      if (action === 'finished') {
        nextProjects = currentProjects.map((project) =>
          project.id === projectId ? { ...project, status: 'FINISHED' } : project,
        );
      }

      if (action === 'delete') {
        nextProjects = currentProjects.filter((project) => project.id !== projectId);
      }

      if (action === 'fork') {
        const sourceProject = currentProjects.find((project) => project.id === projectId);
        if (!sourceProject) {
          return currentProjects;
        }

        const currentUser = getCurrentUser();

        const forkedProject = {
          ...sourceProject,
          id: `${sourceProject.id}-fork-${Date.now()}`,
          title: `Copy of ${sourceProject.title}`,
          createdAt: new Date().toISOString(),
          status: 'ACTIVE',
          isOwner: true,
          ownerName: currentUser.name || '',
          ownerEmail: currentUser.email || '',
          updateCount: 0,
        };

        nextProjects = [forkedProject, ...currentProjects];
      }

      writeStoredProjects(nextProjects);
      return nextProjects;
    });
  }

  const currentProjects = projects.filter((project) => project.status !== 'FINISHED');
  const finishedProjects = projects.filter((project) => project.status === 'FINISHED');

  return (
    <section className="page-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Projects</p>
          <h2>PoaLab projects</h2>
          <p>Browse current builds and open a project to follow its update timeline.</p>
        </div>
        <Link className="primary-button" to="/create">Create a project</Link>
      </div>

      {isLoading ? <p>Loading projects...</p> : null}
      {errorMessage ? <p className="form-error">{errorMessage}</p> : null}

      {!isLoading && !errorMessage ? (
        <>
          <section className="section-stack">
            <div className="section-heading compact-heading">
              <h3>Current Projects</h3>
            </div>
            {currentProjects.length > 0 ? (
              <div className="project-grid">
                {currentProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} onAction={handleProjectAction} />
                ))}
              </div>
            ) : (
              <p className="empty-state">No active projects yet. Start a new build to get things moving.</p>
            )}
          </section>

          <section className="section-stack">
            <div className="section-heading compact-heading">
              <h3>Finished Projects</h3>
            </div>
            {finishedProjects.length > 0 ? (
              <div className="project-grid">
                {finishedProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} onAction={handleProjectAction} />
                ))}
              </div>
            ) : (
              <p className="empty-state">Finished work will appear here once a project is marked complete.</p>
            )}
          </section>
        </>
      ) : null}
    </section>
  );
}
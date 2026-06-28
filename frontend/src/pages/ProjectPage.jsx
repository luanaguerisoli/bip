import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Timeline from '../components/Timeline';
import { getProject, getUpdates } from '../services/api';

export default function ProjectPage() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [updates, setUpdates] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function loadProject() {
      try {
        setErrorMessage('');
        const [projectData, updatesData] = await Promise.all([
          getProject(id),
          getUpdates(id),
        ]);

        if (isMounted) {
          setProject(projectData);
          setUpdates(updatesData);
        }
      } catch (error) {
        if (isMounted) {
          setErrorMessage(error.message || 'Could not load the project.');
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadProject();

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (isLoading) {
    return <p>Loading project...</p>;
  }

  if (errorMessage) {
    return <p className="form-error">{errorMessage}</p>;
  }

  return (
    <section className="page-section">
      <div className="project-hero">
        <div>
          <p className="eyebrow">Project details</p>
          <h2>{project.title}</h2>
          <p>{project.description}</p>
          <p className="card-meta">Owner: {project.owner?.name ?? 'Unknown'}</p>
        </div>
        <Link className="primary-button" to={`/project/${id}/add-update`}>
          Add update
        </Link>
      </div>

      <section className="panel">
        <h2>Timeline</h2>
        <p>Updates are shown from oldest to newest.</p>
        <Timeline updates={updates} />
      </section>
    </section>
  );
}
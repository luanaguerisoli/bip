import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProjectForm from '../components/ProjectForm';
import { createProject } from '../services/api';

export default function CreateProject() {
  const navigate = useNavigate();
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  async function handleCreateProject(formData, resetForm) {
    try {
      setIsSaving(true);
      setErrorMessage('');
      const project = await createProject({ ...formData, status: 'ACTIVE', isOwner: true });
      // Persist current user info so ownership can be detected later
      try {
        if (typeof window !== 'undefined') {
          window.localStorage.setItem('poalab-current-user', JSON.stringify({
            name: formData.ownerName,
            email: formData.ownerEmail,
          }));
        }
      } catch (e) {
        // ignore storage errors
      }
      resetForm();
      navigate(`/project/${project.id}`);
    } catch (error) {
      setErrorMessage(error.message || 'Could not create project.');
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <section className="page-section narrow-layout">
      <div className="section-heading">
        <div>
          <p className="eyebrow">New project</p>
          <h2>Create a PoaLab project</h2>
          <p>Add a title, description, and owner details to start the project timeline.</p>
        </div>
      </div>

      <ProjectForm
        onSubmit={handleCreateProject}
        isSaving={isSaving}
        errorMessage={errorMessage}
      />
    </section>
  );
}
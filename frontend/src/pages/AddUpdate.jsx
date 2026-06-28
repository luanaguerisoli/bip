import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import UpdateForm from '../components/UpdateForm';
import { addUpdate } from '../services/api';

export default function AddUpdate() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  async function handleAddUpdate(formData, resetForm) {
    try {
      setIsSaving(true);
      setErrorMessage('');
      await addUpdate(id, formData);
      resetForm();
      navigate(`/project/${id}`);
    } catch (error) {
      setErrorMessage(error.message || 'Could not add update.');
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <section className="page-section narrow-layout">
      <div className="section-heading">
        <div>
          <p className="eyebrow">New update</p>
          <h2>Add a project update</h2>
          <p>Describe the next milestone and optionally include an image.</p>
        </div>
      </div>

      <UpdateForm
        onSubmit={handleAddUpdate}
        isSaving={isSaving}
        errorMessage={errorMessage}
      />
    </section>
  );
}
import { useState } from 'react';

const INITIAL_FORM = {
  title: '',
  description: '',
  ownerName: '',
  ownerEmail: '',
};

export default function ProjectForm({ onSubmit, isSaving, errorMessage }) {
  const [formData, setFormData] = useState(INITIAL_FORM);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    await onSubmit(formData, () => setFormData(INITIAL_FORM));
  }

  return (
    <form className="panel form-panel" onSubmit={handleSubmit}>
      <label htmlFor="title">Project title</label>
      <input id="title" name="title" value={formData.title} onChange={handleChange} required />

      <label htmlFor="description">Description</label>
      <textarea
        id="description"
        name="description"
        rows="5"
        value={formData.description}
        onChange={handleChange}
        required
      />

      <label htmlFor="ownerName">Owner name</label>
      <input id="ownerName" name="ownerName" value={formData.ownerName} onChange={handleChange} required />

      <label htmlFor="ownerEmail">Owner email</label>
      <input
        id="ownerEmail"
        name="ownerEmail"
        type="email"
        value={formData.ownerEmail}
        onChange={handleChange}
        required
      />

      {errorMessage ? <p className="form-error">{errorMessage}</p> : null}

      <button className="primary-button" type="submit" disabled={isSaving}>
        {isSaving ? 'Saving project...' : 'Create project'}
      </button>
    </form>
  );
}
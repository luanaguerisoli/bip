import { useState } from 'react';

const INITIAL_FORM = {
  content: '',
  imageUrl: '',
};

export default function UpdateForm({ onSubmit, isSaving, errorMessage }) {
  const [formData, setFormData] = useState(INITIAL_FORM);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  }

  function handleFileChange(event) {
    const file = event.target.files?.[0];
    if (!file) {
      setFormData((current) => ({
        ...current,
        imageUrl: '',
      }));
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      setFormData((current) => ({
        ...current,
        imageUrl: result,
      }));
    };
    reader.readAsDataURL(file);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const payload = {
      content: formData.content,
      imageUrl: formData.imageUrl ?? '',
    };

    await onSubmit(payload, () => setFormData(INITIAL_FORM));
  }

  return (
    <form className="panel form-panel" onSubmit={handleSubmit}>
      <label htmlFor="content">Update details</label>
      <textarea
        id="content"
        name="content"
        rows="6"
        value={formData.content}
        onChange={handleChange}
        required
      />

      <label htmlFor="imageUpload">Upload image</label>
      <input
        id="imageUpload"
        name="imageUpload"
        type="file"
        accept="image/*"
        onChange={handleFileChange}
      />

      {errorMessage ? <p className="form-error">{errorMessage}</p> : null}

      <button className="primary-button" type="submit" disabled={isSaving}>
        {isSaving ? 'Saving update...' : 'Add update'}
      </button>
    </form>
  );
}
//tworzenie/edycja notatek, dla edycji pobiera dane po id
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createNote, updateNote, getNoteById } from '../services/noteService';

const NoteForm = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState({ title: '', content: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isEdit) return;
    const fetch = async () => {
      try {
        const { data } = await getNoteById(id);
        setForm({ title: data.title, content: data.content });
      } catch {
        setServerError('Failed to load note');
      }
    };
    fetch();
  }, [id, isEdit]);

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Title is required';
    else if (form.title.length > 100) errs.title = 'Title cannot exceed 100 characters';

    if (!form.content.trim()) errs.content = 'Content is required';
    else if (form.content.length > 2000) errs.content = 'Content cannot exceed 2000 characters';
    return errs;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) return setErrors(errs);

    setLoading(true);
    setServerError('');
    try {
      if (isEdit) {
        await updateNote(id, form);
      } else {
        await createNote(form);
      }
      navigate('/');
    } catch (err) {
      const data = err.response?.data;
      if (data?.errors) {
        setServerError(data.errors.map((e) => e.msg).join(', '));
      } else {
        setServerError(data?.message || 'Failed to save note');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h2>{isEdit ? 'Edit Note' : 'New Note'}</h2>
      {serverError && <div className="error-msg">{serverError}</div>}
      <form onSubmit={handleSubmit} noValidate className="note-form">
        <div className="form-group">
          <label>Title</label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            className={errors.title ? 'input-error' : ''}
            maxLength={100}
          />
          {errors.title && <span className="field-error">{errors.title}</span>}
        </div>

        <div className="form-group">
          <label>Content</label>
          <textarea
            name="content"
            value={form.content}
            onChange={handleChange}
            className={errors.content ? 'input-error' : ''}
            rows={8}
            maxLength={2000}
          />
          <small className="char-count">{form.content.length}/2000</small>
          {errors.content && <span className="field-error">{errors.content}</span>}
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Saving...' : isEdit ? 'Update Note' : 'Create Note'}
          </button>
          <button type="button" className="btn" onClick={() => navigate('/')}>Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default NoteForm;

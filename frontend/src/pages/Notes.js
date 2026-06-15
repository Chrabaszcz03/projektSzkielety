//lista notatek
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getNotes, deleteNote } from '../services/noteService';

const Notes = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchNotes = async () => {
    try {
      const { data } = await getNotes();
      setNotes(data);
    } catch (err) {
      setError('Failed to load notes');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchNotes(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this note?')) return;
    try {
      await deleteNote(id);
      setNotes(notes.filter((n) => n._id !== id));
    } catch {
      alert('Failed to delete note');
    }
  };

  if (loading) return <div className="container"><p>Loading...</p></div>;

  return (
    <div className="container">
      <div className="notes-header">
        <h2>My Notes</h2>
        <Link to="/notes/new" className="btn btn-primary">+ New Note</Link>
      </div>

      {error && <div className="error-msg">{error}</div>}

      {notes.length === 0 ? (
        <p className="empty-msg">No notes yet. Create one!</p>
      ) : (
        <div className="notes-grid">
          {notes.map((note) => (
            <div key={note._id} className="note-card">
              <h3>{note.title}</h3>
              <p>{note.content.length > 120 ? note.content.slice(0, 120) + '...' : note.content}</p>
              <small>{new Date(note.createdAt).toLocaleDateString()}</small>
              <div className="note-actions">
                <Link to={`/notes/${note._id}/edit`} className="btn btn-sm">Edit</Link>
                <button onClick={() => handleDelete(note._id)} className="btn btn-sm btn-danger">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Notes;

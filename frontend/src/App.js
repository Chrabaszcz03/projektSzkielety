//konfiguracja routingu, AuthProvider do globalnego stanu autoryzacji
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import PrivateRoute from './components/PrivateRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Notes from './pages/Notes';
import NoteForm from './pages/NoteForm';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<PrivateRoute><Notes /></PrivateRoute>} />
          <Route path="/notes/new" element={<PrivateRoute><NoteForm /></PrivateRoute>} />
          <Route path="/notes/:id/edit" element={<PrivateRoute><NoteForm /></PrivateRoute>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;

import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import CreateProject from './pages/CreateProject';
import ProjectPage from './pages/ProjectPage';
import AddUpdate from './pages/AddUpdate';

export default function App() {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />

      <main id="main-content" className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<CreateProject />} />
          <Route path="/project/:id" element={<ProjectPage />} />
          <Route path="/project/:id/add-update" element={<AddUpdate />} />
        </Routes>
      </main>
    </div>
  );
}
import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="site-header">
      <div>
        <p className="eyebrow">PoaLab</p>
        <h1>Project Platform</h1>
        <p className="site-description">
          Track projects, document milestones, and review the full update timeline in one place.
        </p>
      </div>

      <nav aria-label="Primary">
        <ul className="nav-list">
          <li>
            <NavLink to="/">My Projects</NavLink>
          </li>
          <li>
            <NavLink to="/create">Create Project</NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}

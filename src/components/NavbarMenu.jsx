import { NavLink } from "react-router-dom";

const navClass = ({ isActive }) =>
  `nav-link px-3 ${isActive ? "active fw-semibold text-white" : "text-white-50"}`;

export default function NavbarMenu() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
      <div className="container">
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Navigáció váltása"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="mainNavbar">
          <div className="navbar-nav gap-lg-2">
            <NavLink to="/" end className={navClass}>
              Csatahajók
            </NavLink>

            <NavLink to="/denmark-strait" className={navClass}>
              A Denmark Strait csata
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
}
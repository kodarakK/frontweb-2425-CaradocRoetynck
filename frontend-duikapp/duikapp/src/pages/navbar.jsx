import { NavLink, Link } from "react-router-dom";
import { useAuth } from "../contexts/auth";
import logo from "../data/images/ADDLOGO.jpg";

export default function Navbar() {
  const { isAuthed } = useAuth();
  return (
    <nav className="navbar sticky-top mb-4 navbar-light bg-light">
      <div className="container-fluid flex-column flex-sm-row align-items-start align-items-sm-center">
        <div className="nav-item my-2 mx-sm-3 my-sm-0">
          <NavLink className="nav-link" to="/home">
            <img src={logo} alt="logo" width="50" />
          </NavLink>
        </div>
        <div className="nav-item my-2 mx-sm-3 my-sm-0">
          <NavLink
            className="nav-link"
            to="/activiteiten"
            data-cy="activiteiten_btn"
          >
            Activiteiten / Agenda
          </NavLink>
        </div>
        <div className="nav-item my-2 mx-sm-3 my-sm-0">
          <NavLink
            className="nav-link"
            to="/inschrijvingen"
            data-cy="inschrijvingen_btn"
          >
            Inschrijvingen
          </NavLink>
        </div>
        <div className="nav-item my-2 mx-sm-3 my-sm-0">
          <NavLink className="nav-link" to="/leningen" data-cy="leningen_btn">
            Uitleningen
          </NavLink>
        </div>
        {/* laatste pagina op navbar tijdelijk tegen admin auth */}
        <div className="nav-item my-2 mx-sm-3 my-sm-0">
          <NavLink
            className="nav-link"
            to="/admin/inventaris"
            data-cy="inventaris_btn"
          >
            Inventaris
          </NavLink>
        </div>

        {isAuthed ? (
          <>
            <div className="flex-grow-1"></div>
            <div className="nav-item my-2 mx-sm-3 my-sm-0">
              <Link className="nav-link" to="/logout" data-cy="logout_btn">
                Logout
              </Link>
            </div>
          </>
        ) : (
          <>
            <div className="flex-grow-1"></div>
            <div className="nav-item my-2 mx-sm-3 my-sm-0">
              <NavLink className="nav-link" to="/login" data-cy="login_btn">
                Login
              </NavLink>
            </div>
          </>
        )}
      </div>
    </nav>
  );
}

import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className='navbar sticky-top mb-4 navbar-light bg-light'>
      <div className='container-fluid flex-column flex-sm-row align-items-start align-items-sm-center'>
        <div className='nav-item my-2 mx-sm-3 my-sm-0'>
          <NavLink className='nav-link' to='/home'>
            Home 
          </NavLink>
        </div>
        <div className='nav-item my-2 mx-sm-3 my-sm-0'>
          <NavLink className='nav-link' to='/activiteitenWrapper'>
            Activiteiten / Agenda
          </NavLink>
        </div>
        <div className='nav-item my-2 mx-sm-3 my-sm-0'>
          <NavLink className='nav-link' to='/inschrijvingen'>
            Inschrijvingen 
          </NavLink>
        </div>
        <div className='nav-item my-2 mx-sm-3 my-sm-0'>
          <NavLink className='nav-link' to='/leningen'>
            Uitleningen
          </NavLink>
        </div>       
        {/* laatste pagina op navbar tijdelijk tegen admin auth */}
        <div className='nav-item my-2 mx-sm-3 my-sm-0'>
          <NavLink className='nav-link' to='/admin/inventaris'>
            Inventaris 
          </NavLink>
        </div>
        <div className='flex-grow-1'></div>
      </div>
    </nav>
  );
}

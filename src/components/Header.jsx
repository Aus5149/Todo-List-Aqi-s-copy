import { NavLink } from 'react-router';

function Header() {
  return (
    <div className="h-[56px] bg-slate-100 flex items-center px-4 justify-between">
      <p>Todos</p>
      <div className="right-side space-x-2">
        <NavLink to="/" className={({ isActive }) => isActive && 'hidden'}>
          Home
        </NavLink>

        <NavLink to="/add" className={({ isActive }) => isActive && 'hidden'}>
          My list
        </NavLink>
      </div>
    </div>
  );
}

export default Header;

import { Outlet } from 'react-router';
import Header from '../components/Header';

function Layout() {
  return (
    <div>
      <Header />
      <div className="max-w-[400px] p-5 mx-auto">
        <Outlet />
        {/* Home */}
        {/* ErrorPage */}
      </div>
    </div>
  );
}

export default Layout;

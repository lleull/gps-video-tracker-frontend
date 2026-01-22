import { useLocation } from 'react-router-dom';

const Header = () => {
  const location = useLocation();

  const getPageTitle = () => {
    const path = location.pathname;
    if (path === '/') return 'Dashboard';
    if (path.includes('/truck/view')) return 'View Trucks';
    if (path.includes('/truck/add')) return 'Add Truck';
    if (path.includes('/car-type/view')) return 'View Car Types';
    if (path.includes('/car-type/add')) return 'Add Car Type';
    if (path.includes('/clients/view')) return 'View Clients';
    if (path.includes('/clients/add')) return 'Add Client';
    if (path.includes('/camera')) return 'Camera Management';
    return 'Dashboard';
  };

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4 shadow-sm">
      <h1 className="text-2xl font-bold text-gray-900">{getPageTitle()}</h1>
    </header>
  );
};

export default Header;

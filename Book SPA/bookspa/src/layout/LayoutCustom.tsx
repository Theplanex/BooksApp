import { Outlet } from 'react-router-dom';
import { NavbarCustom } from '../assets/components/NavbarCustom';

export const LayoutCustom = () => {
  return (
    <>
      <NavbarCustom />
      <div className="container">
        <Outlet />
      </div>
    </>
  );
};

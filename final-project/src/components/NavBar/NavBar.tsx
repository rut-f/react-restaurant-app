import React, { FC, useEffect } from 'react';
import './NavBar.scss';
import { Outlet, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

interface NavBarProps { }

const NavBar: FC<NavBarProps> = () => {
  const user = useSelector((state: any) => state.user.userDetails);
  const navigate = useNavigate();
  useEffect(() => {
    if (!user) {
      navigate('/');
    }
  }, [user]);


  return (
    <div className="nav-container">
      <div className="nav-content">
        <div className="nav-logo" onClick={() => navigate('/')}>
          <span>מסעדה חלבית</span>
          <p>אוכל נקי. חלבי. ישראלי.</p>
        </div>
        <div className="nav-links">
          <button onClick={() => navigate('/navBar/productList')}>🍽 תפריט</button>
          <button onClick={() => navigate('/navBar/userDetails')}>👤 פרטים אישיים</button>
          <button onClick={() => navigate('/navBar/shoppingCart')}>🛒 ההזמנה שלי</button>
          {user.isAdmin && <button className="highlight" onClick={() => navigate('/navBar/addProduct')}>➕ הוספת מוצר</button>}
        </div>
      </div>
      <div className="nav-outlet">
        <Outlet />
      </div>
    </div>
  );
};

export default NavBar;

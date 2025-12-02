import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

function DashboardLayout({ children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      setUser(JSON.parse(userStr));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  // Navigation Items
  const navItems = [
    { path: '/dashboard', icon: '????', label: 'Home' },
    { path: '/listings', icon: '????', label: 'Listings' },
    { path: '/add', icon: '???', label: 'Add', isSpecial: true },
    { path: '/messages', icon: '??????', label: 'Messages' },
    { path: '/profile', icon: '????', label: 'Profile' },
  ];

  return (
    <div className="d-flex min-vh-100 bg-light">
      {/* Sidebar (Desktop) */}
      <aside className="d-none d-lg-block bg-white border-end position-fixed h-100" style={{ width: '280px', zIndex: 1000 }}>
        <div className="p-4">
          <Link to="/" className="text-decoration-none fs-4 fw-bold" style={{ color: 'var(--primary-green)' }}>
            ???? NaijaShield
          </Link>
        </div>
        
        <div className="px-3">
          {user && (
            <div className="mb-4 p-3 bg-light rounded-3">
              <div className="small text-muted">Logged in as</div>
              <div className="fw-bold text-capitalize">{user.role || 'User'}</div>
            </div>
          )}

          <nav className="nav flex-column gap-2">
            {navItems.map((item) => (
              !item.isSpecial && (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`nav-link d-flex align-items-center px-3 py-2 rounded-3 ${
                    isActive(item.path) 
                      ? 'bg-success text-white' 
                      : 'text-dark hover-bg-light'
                  }`}
                >
                  <span className="me-3 fs-5">{item.icon}</span>
                  {item.label}
                </Link>
              )
            ))}
            
            <button 
              onClick={handleLogout}
              className="nav-link d-flex align-items-center px-3 py-2 rounded-3 text-danger mt-4 border-0 bg-transparent w-100"
            >
              <span className="me-3 fs-5">????</span>
              Logout
            </button>
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow-1" style={{ marginLeft: '0', paddingBottom: '80px' }}>
        {/* Desktop Header */}
        <header className="d-none d-lg-block bg-white border-bottom py-3 px-4 mb-4 sticky-top" style={{ marginLeft: '280px' }}>
          <div className="d-flex justify-content-between align-items-center">
            <h4 className="m-0 fw-bold">
              {navItems.find(i => isActive(i.path))?.label || 'Dashboard'}
            </h4>
            <div className="d-flex align-items-center gap-3">
              <button className="btn btn-light rounded-circle p-2 position-relative">
                ????
                <span className="position-absolute top-0 start-100 translate-middle p-1 bg-danger border border-light rounded-circle">
                  <span className="visually-hidden">New alerts</span>
                </span>
              </button>
              <div className="bg-success text-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                {user?.full_name?.[0] || 'U'}
              </div>
            </div>
          </div>
        </header>

        {/* Mobile Header */}
        <header className="d-lg-none bg-white border-bottom py-3 px-3 sticky-top d-flex justify-content-between align-items-center">
          <Link to="/" className="text-decoration-none fs-4 fw-bold" style={{ color: 'var(--primary-green)' }}>
            ????
          </Link>
          <h5 className="m-0 fw-bold">
            {navItems.find(i => isActive(i.path))?.label || 'Dashboard'}
          </h5>
          <div className="bg-success text-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: '35px', height: '35px' }}>
            {user?.full_name?.[0] || 'U'}
          </div>
        </header>

        {/* Content Area */}
        <div className="container-fluid p-3 p-lg-4" style={{ marginLeft: '0' }}>
          <div className="row">
            <div className="col-12 col-lg-10 offset-lg-2">
               {/* Reset margin for desktop content alignment */}
               <div style={{ marginLeft: '-16.666667%' }}> 
                 {/* Hacky fix for offset, better to just use margin-left on container */}
               </div>
               {/* Actually, let's just use a wrapper div for desktop margin */}
            </div>
          </div>
          
          {/* Correct Desktop Margin Wrapper */}
          <div className="d-none d-lg-block" style={{ marginLeft: '280px' }}>
            {children}
          </div>
          
          {/* Mobile Content (No Margin) */}
          <div className="d-lg-none">
            {children}
          </div>
        </div>
      </main>

      {/* Bottom Navigation (Mobile) */}
      <nav className="d-lg-none fixed-bottom bg-white border-top pb-safe">
        <div className="d-flex justify-content-around align-items-center py-2">
          {navItems.map((item) => (
            item.isSpecial ? (
              <Link 
                key={item.path}
                to={item.path}
                className="bg-success text-white rounded-circle d-flex align-items-center justify-content-center shadow"
                style={{ width: '56px', height: '56px', marginTop: '-28px', border: '4px solid white' }}
              >
                <span className="fs-4">{item.icon}</span>
              </Link>
            ) : (
              <Link 
                key={item.path}
                to={item.path}
                className={`text-decoration-none d-flex flex-column align-items-center small ${
                  isActive(item.path) ? 'text-success fw-bold' : 'text-muted'
                }`}
              >
                <span className="fs-4 mb-1">{item.icon}</span>
                <span style={{ fontSize: '0.75rem' }}>{item.label}</span>
              </Link>
            )
          ))}
        </div>
      </nav>
    </div>
  );
}

export default DashboardLayout;

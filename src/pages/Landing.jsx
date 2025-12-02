import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

/**
 * Landing Page (Vanilla Bootstrap)
 * 
 * Using regular Bootstrap grid classes: container, row, col
 */
function Landing() {
  return (
    <div>
      <Navbar />
      
      {/* Hero Section */}
      <div className="container mt-5 pt-5">
        <div className="row align-items-center min-vh-75">
          <div className="col-lg-6 text-center text-lg-start mb-4 mb-lg-0">
            <h1 className="display-3 fw-bold mb-4">
              Welcome to{' '}
              <span style={{ color: 'var(--primary-green)' }}>NaijaShield</span>
            </h1>
            
            <p className="lead text-muted mb-4">
              Connecting Nigerian farmers with buyers and cooperatives.
              Secure your agricultural future with NaijaShield.
            </p>
            
            <div className="d-grid gap-3 d-md-flex">
              <Link to="/signup" className="btn btn-primary btn-lg px-5">
                Get Started
              </Link>
              <Link to="/login" className="btn btn-outline-primary btn-lg px-5">
                Login
              </Link>
            </div>
          </div>
          
          <div className="col-lg-6 text-center">
            <div 
              className="p-5 rounded-circle d-inline-block"
              style={{ 
                backgroundColor: 'var(--primary-green)',
                fontSize: '10rem'
              }}
            >
              ????
            </div>
          </div>
        </div>
        
        {/* Features Section */}
        <div className="row mt-5 pt-5">
          <div className="col-md-4 text-center mb-4">
            <div className="fs-1 mb-3">????</div>
            <h3>For Farmers</h3>
            <p className="text-muted">
              List your produce and connect directly with buyers
            </p>
          </div>
          <div className="col-md-4 text-center mb-4">
            <div className="fs-1 mb-3">????</div>
            <h3>For Buyers</h3>
            <p className="text-muted">
              Source quality agricultural products directly from farmers
            </p>
          </div>
          <div className="col-md-4 text-center mb-4">
            <div className="fs-1 mb-3">????</div>
            <h3>For Cooperatives</h3>
            <p className="text-muted">
              Manage your members and coordinate bulk sales
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Landing;

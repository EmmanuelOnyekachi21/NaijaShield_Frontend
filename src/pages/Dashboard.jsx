import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../components/DashboardLayout';
import api, { authService } from '../services/api';

function Dashboard() {
  const [user, setUser] = useState(null);
  const [profileCompletion, setProfileCompletion] = useState(0)

  useEffect(() => {
    async function fetchProfile() {
      try{
        const data = await authService.getCurrentUser();
        setUser(data);
        setProfileCompletion(data.profile_completion)
      } catch (err) {
        // ERROR HANDLED HERE
        const message =
          err.response?.data?.message ||
          err.response?.data?.error ||
          err.message;
        
        toast.error(message);  // ❌ toast error popup
        
      }
    }
    fetchProfile();

  }, [profileCompletion])

  // Placeholder stats
  const stats = [
    { label: 'Active Listings', value: '0', icon: '????', color: 'primary' },
    { label: 'Messages', value: '0', icon: '??????', color: 'info' },
    { label: 'Profile', value: user?.profile_completion, icon: '????', color: 'warning' },
  ];

  return (
    <DashboardLayout>
      {/* Welcome Section */}
      <div className="mb-4">
        <h2 className="fw-bold mb-1">Welcome back!</h2>
        <p className="text-muted">
          Here's what's happening with your 
          <span className="fw-bold text-success mx-1 text-capitalize">
            {user?.role || 'account'}
          </span> 
          today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="row g-3 mb-4">
        {stats.map((stat, index) => (
          <div key={index} className="col-12 col-md-4">
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body d-flex align-items-center p-4">
                <div className={`bg-${stat.color}-subtle p-3 rounded-circle me-3`}>
                  <span className="fs-3">{stat.icon}</span>
                </div>
                <div>
                  <h6 className="text-muted mb-1">{stat.label}</h6>
                  <h3 className="fw-bold mb-0">{stat.value}</h3>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Action Card */}
      <div className="card border-0 shadow-sm bg-success text-white overflow-hidden">
        <div className="card-body p-4 position-relative">
          <div className="row align-items-center position-relative z-1">
            <div className="col-md-8">
              <h3 className="fw-bold mb-2">Complete Your Profile</h3>
              <p className="mb-3 opacity-75">
                Add your full name and email to get verified and start trading securely on NaijaShield.
              </p>
              <Link to="/profile" className="btn btn-light text-success fw-bold px-4">
                Go to Profile
              </Link>
            </div>
            <div className="col-md-4 text-center d-none d-md-block">
              <div style={{ fontSize: '5rem', opacity: 0.8 }}>????</div>
            </div>
          </div>
          
          {/* Decorative circles */}
          <div 
            className="position-absolute rounded-circle bg-white opacity-10" 
            style={{ width: '200px', height: '200px', top: '-50px', right: '-50px' }}
          ></div>
          <div 
            className="position-absolute rounded-circle bg-white opacity-10" 
            style={{ width: '100px', height: '100px', bottom: '-20px', left: '20%' }}
          ></div>
        </div>
      </div>

      {/* Recent Activity Placeholder */}
      <div className="mt-4">
        <h5 className="fw-bold mb-3">Recent Activity</h5>
        <div className="card border-0 shadow-sm">
          <div className="card-body text-center py-5">
            <div className="text-muted mb-3" style={{ fontSize: '3rem' }}>??????</div>
            <h6>No recent activity</h6>
            <p className="text-muted small">Your recent transactions and messages will appear here.</p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Dashboard;

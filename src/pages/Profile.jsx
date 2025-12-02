import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import DashboardLayout from '../components/DashboardLayout';
import { authService } from '../services/api';

function Profile() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  
  // User Data State
  const [profileData, setProfileData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone_number: '',
    role: ''
  });

  // Password Change State
  const [passData, setPassData] = useState({
    current_password: '',
    new_password: '',
    confirm_password: ''
  });
  const [showPass, setShowPass] = useState(false);

  // Fetch User Data on Mount
  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const data = await authService.getCurrentUser();
      setProfileData({
        first_name: data.first_name || '',
        last_name: data.last_name || '',
        email: data.email || '',
        phone_number: data.phone_number || '',
        role: data.role || ''
      });
    } catch (error) {
      console.error(error);
      toast.error('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  // Handle Profile Update
  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await authService.updateProfile({
        first_name: profileData.first_name,
        last_name: profileData.last_name,
        email: profileData.email
      });
      toast.success('Profile updated successfully');
      
      // Update local storage user info
      const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
      localStorage.setItem('user', JSON.stringify({
        ...currentUser,
        first_name: profileData.first_name,
        last_name: profileData.last_name
      }));
      
    } catch (error) {
      console.error(error);
      toast.error('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  // Handle Password Change
  const handlePasswordChange = async (e) => {
    e.preventDefault();
    
    if (passData.new_password !== passData.confirm_password) {
      toast.error("New passwords don't match");
      return;
    }

    if (passData.new_password.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }

    try {
      await authService.changePassword(passData.current_password, passData.new_password);
      toast.success('Password changed successfully');
      setPassData({ current_password: '', new_password: '', confirm_password: '' });
      setShowPass(false);
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.detail || 'Failed to change password');
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="text-center py-5">
          <div className="spinner-border text-success" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="mb-4">
        <h2 className="fw-bold">My Profile</h2>
        <p className="text-muted">Manage your account settings</p>
      </div>

      <div className="row g-4">
        {/* Left Column: Profile Card */}
        <div className="col-md-4">
          <div className="card border-0 shadow-sm text-center p-4">
            <div className="mx-auto mb-3 bg-success text-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: '100px', height: '100px', fontSize: '2.5rem' }}>
              {profileData.first_name?.[0] || 'U'}
            </div>
            <h4 className="fw-bold mb-1">
              {profileData.first_name} {profileData.last_name}
            </h4>
            <p className="text-muted mb-2">{profileData.phone_number}</p>
            <div>
              <span className="badge bg-success-subtle text-success border border-success px-3 py-2 rounded-pill text-capitalize">
                {profileData.role}
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Edit Forms */}
        <div className="col-md-8">
          {/* Personal Info Form */}
          <div className="card border-0 shadow-sm mb-4">
            <div className="card-header bg-white py-3">
              <h5 className="mb-0 fw-bold">Personal Information</h5>
            </div>
            <div className="card-body p-4">
              <form onSubmit={handleProfileUpdate}>
                <div className="row mb-3">
                  <div className="col-md-6">
                    <label className="form-label">First Name</label>
                    <input
                      type="text"
                      className="form-control"
                      value={profileData.first_name}
                      onChange={(e) => setProfileData({...profileData, first_name: e.target.value})}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Last Name</label>
                    <input
                      type="text"
                      className="form-control"
                      value={profileData.last_name}
                      onChange={(e) => setProfileData({...profileData, last_name: e.target.value})}
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    className="form-control"
                    value={profileData.email}
                    onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Phone Number</label>
                  <input
                    type="text"
                    className="form-control bg-light"
                    value={profileData.phone_number}
                    readOnly
                    title="Phone number cannot be changed"
                  />
                  <div className="form-text">Phone number cannot be changed.</div>
                </div>

                <div className="d-flex justify-content-end">
                  <button type="submit" className="btn btn-primary" disabled={saving}>
                    {saving ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Change Password Section */}
          <div className="card border-0 shadow-sm">
            <div 
              className="card-header bg-white py-3 d-flex justify-content-between align-items-center cursor-pointer"
              onClick={() => setShowPass(!showPass)}
              style={{ cursor: 'pointer' }}
            >
              <h5 className="mb-0 fw-bold">Change Password</h5>
              <button className="btn btn-sm btn-light">
                {showPass ? '???' : '???'}
              </button>
            </div>
            
            {showPass && (
              <div className="card-body p-4">
                <form onSubmit={handlePasswordChange}>
                  <div className="mb-3">
                    <label className="form-label">Current Password</label>
                    <input
                      type="password"
                      className="form-control"
                      value={passData.current_password}
                      onChange={(e) => setPassData({...passData, current_password: e.target.value})}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">New Password</label>
                    <input
                      type="password"
                      className="form-control"
                      value={passData.new_password}
                      onChange={(e) => setPassData({...passData, new_password: e.target.value})}
                      required
                      minLength={8}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Confirm New Password</label>
                    <input
                      type="password"
                      className="form-control"
                      value={passData.confirm_password}
                      onChange={(e) => setPassData({...passData, confirm_password: e.target.value})}
                      required
                    />
                  </div>
                  <div className="d-flex justify-content-end">
                    <button type="submit" className="btn btn-warning text-white">
                      Update Password
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Profile;

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Navbar from '../components/Navbar';
import { authService } from '../services/api';

function SignUp() {
  const navigate = useNavigate();
  
  // Form State
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone_number: '',
    password: '',
    password2: '',
    role: ''
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Auto-format phone number
    if (name === 'phone_number') {
      const cleaned = value.replace(/\D/g, '');
      let formatted = cleaned;
      if (cleaned.length > 4) {
        formatted = `${cleaned.slice(0, 4)} ${cleaned.slice(4)}`;
      }
      setFormData(prev => ({ ...prev, [name]: formatted }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
    
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  // Handle Role Selection
  const handleRoleSelect = (role) => {
    setFormData(prev => ({ ...prev, role }));
    if (errors.role) {
      setErrors(prev => ({ ...prev, role: null }));
    }
  };

  // Validate Form
  const validate = () => {
    const newErrors = {};
    const phoneDigits = formData.phone_number.replace(/\s/g, '');
    
    if (!formData.first_name.trim()) newErrors.first_name = "First name is required";
    if (!formData.last_name.trim()) newErrors.last_name = "Last name is required";
    
    if (phoneDigits.length < 10) {
      newErrors.phone_number = "Phone number must be at least 10 digits";
    }
    
    if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    if (formData.password !== formData.password2) {
      newErrors.password2 = "Passwords do not match";
    }
    
    if (!formData.role) {
      newErrors.role = "Please select a role";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) return;
    
    setLoading(true);
    try {
      // Prepare data for API
      const apiData = {
        ...formData,
        phone_number: formData.phone_number.replace(/\s/g, '') // Clean phone
      };
      
      const data = await authService.register(apiData);
      
      // Save tokens
      localStorage.setItem('access_token', data.access);
      localStorage.setItem('refresh_token', data.refresh);
      localStorage.setItem('user', JSON.stringify({ 
        role: formData.role,
        first_name: formData.first_name,
        last_name: formData.last_name
      }));
      
      toast.success('Account created successfully!');
      navigate('/dashboard');
      
    } catch (err) {
      console.error(err);
      const errorMessage = err.response?.data?.detail || 
                           Object.values(err.response?.data || {}).flat()[0] ||
                           "Registration failed. Please try again.";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-vh-100 bg-light">
      <Navbar />
      
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="card shadow-sm border-0">
              <div className="card-body p-4 p-md-5">
                
                <div className="text-center mb-4">
                  <div className="display-1 mb-2">????</div>
                  <h2 className="fw-bold">Join NaijaShield</h2>
                  <p className="text-muted">Create your account to get started</p>
                </div>

                <form onSubmit={handleSubmit}>
                  {/* Name Fields */}
                  <div className="row mb-3">
                    <div className="col-md-6 mb-3 mb-md-0">
                      <label className="form-label fw-semibold">First Name</label>
                      <input
                        type="text"
                        name="first_name"
                        className={`form-control ${errors.first_name ? 'is-invalid' : ''}`}
                        value={formData.first_name}
                        onChange={handleChange}
                      />
                      {errors.first_name && <div className="invalid-feedback">{errors.first_name}</div>}
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Last Name</label>
                      <input
                        type="text"
                        name="last_name"
                        className={`form-control ${errors.last_name ? 'is-invalid' : ''}`}
                        value={formData.last_name}
                        onChange={handleChange}
                      />
                      {errors.last_name && <div className="invalid-feedback">{errors.last_name}</div>}
                    </div>
                  </div>

                  {/* Email & Phone */}
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="optional"
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">Phone Number</label>
                    <input
                      type="text"
                      name="phone_number"
                      className={`form-control ${errors.phone_number ? 'is-invalid' : ''}`}
                      placeholder="0801 234 5678"
                      value={formData.phone_number}
                      onChange={handleChange}
                      maxLength={15}
                    />
                    {errors.phone_number && <div className="invalid-feedback">{errors.phone_number}</div>}
                  </div>

                  {/* Passwords */}
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Password</label>
                    <div className="input-group">
                      <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                        value={formData.password}
                        onChange={handleChange}
                      />
                      <button 
                        className="btn btn-outline-secondary" 
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? "Hide" : "Show"}
                      </button>
                      {errors.password && <div className="invalid-feedback d-block">{errors.password}</div>}
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-semibold">Confirm Password</label>
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password2"
                      className={`form-control ${errors.password2 ? 'is-invalid' : ''}`}
                      value={formData.password2}
                      onChange={handleChange}
                    />
                    {errors.password2 && <div className="invalid-feedback">{errors.password2}</div>}
                  </div>

                  {/* Role Selection */}
                  <div className="mb-4">
                    <label className="form-label fw-semibold d-block mb-3">I am a...</label>
                    <div className="row g-3">
                      {['farmer', 'buyer', 'cooperative'].map((role) => (
                        <div className="col-4" key={role}>
                          <div 
                            className={`card h-100 text-center p-2 cursor-pointer transition-all ${formData.role === role ? 'border-success bg-success-subtle' : ''}`}
                            onClick={() => handleRoleSelect(role)}
                            style={{ cursor: 'pointer', borderWidth: formData.role === role ? '2px' : '1px' }}
                          >
                            <div className="card-body p-2">
                              <div className="fs-1 mb-1">
                                {role === 'farmer' ? '????' : role === 'buyer' ? '????' : '????'}
                              </div>
                              <small className="fw-bold d-block text-capitalize">{role}</small>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    {errors.role && <div className="text-danger small mt-2">{errors.role}</div>}
                  </div>

                  <button 
                    type="submit" 
                    className="btn btn-primary btn-lg w-100"
                    disabled={loading}
                  >
                    {loading ? "Creating Account..." : "Create Account"}
                  </button>

                  <div className="text-center mt-3">
                    <p className="mb-0 text-muted">
                      Already have an account? <Link to="/login" className="text-decoration-none fw-bold" style={{ color: 'var(--primary-green)' }}>Login</Link>
                    </p>
                  </div>

                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignUp;

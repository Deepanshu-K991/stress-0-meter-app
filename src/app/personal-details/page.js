'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { saveToLocalStorage, getFromLocalStorage } from '../../utils/storage';

export default function PersonalDetailsPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    age: '',
    gender: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }
    
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\+?[\d\s\-\(\)]{10,}$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    
    // Updated age validation - only if provided and must be greater than 0
    if (formData.age.trim() && (isNaN(formData.age) || formData.age <= 0 || formData.age > 150)) {
      newErrors.age = 'Please enter a valid age (1-150)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Get existing assessment data
      const assessmentData = getFromLocalStorage('stressAssessment');
      
      if (!assessmentData) {
        alert('Assessment data not found. Please retake the assessment.');
        router.push('/stressometer');
        return;
      }
      
      // Combine assessment data with personal details
      const completeData = {
        ...assessmentData,
        personalDetails: {
          ...formData,
          submittedAt: new Date().toISOString()
        }
      };
      
      // Save complete data
      const saved = saveToLocalStorage('completeAssessment', completeData);
      
      if (saved) {
        // Simulate processing delay
        setTimeout(() => {
          router.push('/payment');
        }, 1500);
      } else {
        throw new Error('Failed to save data');
      }
      
    } catch (error) {
      setIsSubmitting(false);
      alert('Error saving your information. Please try again.');
    }
  };

  const handleBack = () => {
    router.push('/stressometer');
  };

  if (isSubmitting) {
    return (
      <div className="person-details-page">
        <div className="person-details-container">
          <div className="submission-progress">
            <h2 className="progress-title">Processing Your Information</h2>
            <p className="progress-text">Please wait while we save your details...</p>
            <div className="loading-spinner">
              <div className="spinner"></div>
            </div>
            <div className="progress-steps">
              <div className="step completed">✓ Assessment Complete</div>
              <div className="step active">📋 Saving Details</div>
              <div className="step">💳 Payment</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="person-details-page">
      <div className="person-details-container">
        <h1 className="details-title">Personal Information</h1>
        <p className="details-subtitle">
          Please provide your details to receive your personalized stress assessment report
        </p>

        <form onSubmit={handleSubmit} className="details-form">
          {/* Basic Information */}
          <div className="form-section">
            <h2 className="section-title">Basic Information</h2>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="firstName" className="form-label">
                  First Name *
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className={`form-input ${errors.firstName ? 'error' : ''}`}
                  placeholder="Enter your first name"
                />
                {errors.firstName && <span className="error-message">{errors.firstName}</span>}
              </div>
              
              <div className="form-group">
                <label htmlFor="lastName" className="form-label">
                  Last Name *
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className={`form-input ${errors.lastName ? 'error' : ''}`}
                  placeholder="Enter your last name"
                />
                {errors.lastName && <span className="error-message">{errors.lastName}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email" className="form-label">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`form-input ${errors.email ? 'error' : ''}`}
                  placeholder="Enter your email address"
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>
              
              <div className="form-group">
                <label htmlFor="phone" className="form-label">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className={`form-input ${errors.phone ? 'error' : ''}`}
                  placeholder="Enter your phone number"
                />
                {errors.phone && <span className="error-message">{errors.phone}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="age" className="form-label">
                  Age (Optional)
                </label>
                <input
                  type="number"
                  id="age"
                  name="age"
                  value={formData.age}
                  onChange={handleInputChange}
                  className={`form-input ${errors.age ? 'error' : ''}`}
                  placeholder="Enter your age (optional)"
                  min="1"
                  max="150"
                />
                {errors.age && <span className="error-message">{errors.age}</span>}
              </div>
              
              <div className="form-group">
                <label htmlFor="gender" className="form-label">
                  Gender (Optional)
                </label>
                <select
                  id="gender"
                  name="gender"
                  value={formData.gender}
                  onChange={handleInputChange}
                  className="form-input"
                >
                  <option value="">Select your gender (optional)</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="non-binary">Non-binary</option>
                  <option value="prefer-not-to-say">Prefer not to say</option>
                </select>
              </div>
            </div>
          </div>

          {/* Privacy Notice */}
          <div className="privacy-notice">
            <p>
              🔒 Your personal information is securely encrypted and will only be used to 
              provide your personalized stress assessment report. We do not share your data 
              with third parties.
            </p>
          </div>

          {/* Form Actions */}
          <div className="form-actions">
            <button type="button" onClick={handleBack} className="btn-secondary">
              ← Back to Assessment
            </button>
            <button type="submit" className="btn-primary">
              Continue to Payment →
            </button>
            </div>
        </form>
      </div>
    </div>
  );
}

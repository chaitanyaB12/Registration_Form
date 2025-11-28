import React, { useState } from 'react';

const StudentRegistrationForm = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dob: '',
    gender: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    agreeTerms: false,
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Validation functions
  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const validatePhone = (phone) => {
    const regex = /^\d{10}$/;
    return regex.test(phone.replace(/\D/g, ''));
  };

  const validateAge = (dob) => {
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age >= 18;
  };

  const validateZipCode = (zipCode) => {
    const regex = /^\d{5,6}$/;
    return regex.test(zipCode);
  };

  // Validate entire form
  const validateForm = () => {
    const newErrors = {};

    if (formData.firstName.trim().length < 2) {
      newErrors.firstName = 'First name must be at least 2 characters';
    }
    if (formData.lastName.trim().length < 2) {
      newErrors.lastName = 'Last name must be at least 2 characters';
    }
    if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!validatePhone(formData.phone)) {
      newErrors.phone = 'Phone number must be 10 digits';
    }
    if (!formData.dob) {
      newErrors.dob = 'Date of birth is required';
    } else if (!validateAge(formData.dob)) {
      newErrors.dob = 'You must be at least 18 years old';
    }
    if (!formData.gender) {
      newErrors.gender = 'Please select a gender';
    }
    if (formData.address.trim().length < 5) {
      newErrors.address = 'Address must be at least 5 characters';
    }
    if (formData.city.trim().length < 2) {
      newErrors.city = 'City must be at least 2 characters';
    }
    if (formData.state.trim().length < 2) {
      newErrors.state = 'State must be at least 2 characters';
    }
    if (!validateZipCode(formData.zipCode)) {
      newErrors.zipCode = 'Zip code must be 5-6 digits';
    }
    if (!formData.agreeTerms) {
      newErrors.agreeTerms = 'You must agree to the terms and conditions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setSubmitted(true);
      console.log('Form submitted');
      
      
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });

   
      setTimeout(() => {
        handleReset();
      }, 3000);
    }
  };

  // Reset form
  const handleReset = () => {
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      dob: '',
      gender: '',
      address: '',
      city: '',
      state: '',
      zipCode: '',
      agreeTerms: false,
    });
    setErrors({});
    setSubmitted(false);
  };

  const isFormValid = () => {
    return (
      formData.firstName.trim().length >= 2 &&
      formData.lastName.trim().length >= 2 &&
      validateEmail(formData.email) &&
      validatePhone(formData.phone) &&
      formData.dob &&
      validateAge(formData.dob) &&
      formData.gender &&
      formData.address.trim().length >= 5 &&
      formData.city.trim().length >= 2 &&
      formData.state.trim().length >= 2 &&
      validateZipCode(formData.zipCode) &&
      formData.agreeTerms
    );
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-600 to-purple-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-3">Student Registration</h1>
          <p className="text-white text-lg">Fill out the form below to register as a student</p>
        </div>

        {/* Success Message */}
        {submitted && (
          <div className="mb-8 p-6 bg-green-50 border-l-4 border-green-500 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-green-700 mb-4">✓ Registration Successful!</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-green-800 text-sm">
              <p><strong>Name:</strong> {formData.firstName} {formData.lastName}</p>
              <p><strong>Email:</strong> {formData.email}</p>
              <p><strong>Phone:</strong> {formData.phone}</p>
              <p><strong>Gender:</strong> {formData.gender}</p>
              <p><strong>DOB:</strong> {new Date(formData.dob).toLocaleDateString()}</p>
              <p><strong>Address:</strong> {formData.address}</p>
              <p><strong>City:</strong> {formData.city}</p>
              <p><strong>State:</strong> {formData.state}</p>
              <p><strong>Zip Code:</strong> {formData.zipCode}</p>
            </div>
          </div>
        )}

        {/* Form Card */}
        <div className="bg-white rounded-lg shadow-2xl overflow-hidden">
          <form onSubmit={handleSubmit} className="p-8 md:p-12">
            {/* Personal Information Section */}
            <div className="mb-12">
              <h2 className="text-2xl font-semibold text-slate-900 mb-8 pb-4 border-b-2 border-blue-500">
                Personal Information
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* First Name */}
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-slate-700 mb-2">
                    First Name <b className='text-red-600'>*</b> 
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    placeholder="Abc"
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                      errors.firstName ? 'border-red-500 bg-red-50' : 'border-slate-300'
                    }`}
                  />
                  {errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>}
                </div>

                {/* Last Name */}
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-slate-700 mb-2">
                    Last Name <b className='text-red-600'>*</b> 
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    placeholder="Xyz"
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                      errors.lastName ? 'border-red-500 bg-red-50' : 'border-slate-300'
                    }`}
                  />
                  {errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                    Email Address <b className='text-red-600'>*</b> 
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="abc@example.com"
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                      errors.email ? 'border-red-500 bg-red-50' : 'border-slate-300'
                    }`}
                  />
                  {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">
                    Phone Number <b className='text-red-600'>*</b> 
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="1234567891"
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                      errors.phone ? 'border-red-500 bg-red-50' : 'border-slate-300'
                    }`}
                  />
                  {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                </div>

                {/* Date of Birth */}
                <div>
                  <label htmlFor="dob" className="block text-sm font-medium text-slate-700 mb-2">
                    Date of Birth <b className='text-red-600'>*</b> 
                  </label>
                  <input
                    type="date"
                    id="dob"
                    name="dob"
                    value={formData.dob}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                      errors.dob ? 'border-red-500 bg-red-50' : 'border-slate-300'
                    }`}
                  />
                  {errors.dob && <p className="text-red-500 text-sm mt-1">{errors.dob}</p>}
                </div>

                {/* Gender */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-3">Gender <b className='text-red-600'>*</b>  </label>
                  <div className="flex gap-6">
                    {['Male', 'Female', 'Other'].map((option) => (
                      <label key={option} className="flex items-center cursor-pointer">
                        <input
                          type="radio"
                          name="gender"
                          value={option}
                          checked={formData.gender === option}
                          onChange={handleInputChange}
                          className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="ml-2 text-slate-700">{option}</span>
                      </label>
                    ))}
                  </div>
                  {errors.gender && <p className="text-red-500 text-sm mt-2">{errors.gender}</p>}
                </div>
              </div>
            </div>

            {/* Address Section */}
            <div className="mb-12">
              <h2 className="text-2xl font-semibold text-slate-900 mb-8 pb-4 border-b-2 border-blue-500">
                Address Information
              </h2>

              <div className="grid grid-cols-1 gap-6">
                {/* Address */}
                <div>
                  <label htmlFor="address" className="block text-sm font-medium text-slate-700 mb-2">
                    Address <b className='text-red-600'>*</b> 
                  </label>
                  <textarea
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="123 Main Street, Apartment 4B"
                    rows="3"
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition resize-none ${
                      errors.address ? 'border-red-500 bg-red-50' : 'border-slate-300'
                    }`}
                  />
                  {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* City */}
                  <div>
                    <label htmlFor="city" className="block text-sm font-medium text-slate-700 mb-2">
                      City <b className='text-red-600'>*</b> 
                    </label>
                    <input
                      type="text"
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      placeholder="New York"
                      className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                        errors.city ? 'border-red-500 bg-red-50' : 'border-slate-300'
                      }`}
                    />
                    {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
                  </div>

                  {/* State */}
                  <div>
                    <label htmlFor="state" className="block text-sm font-medium text-slate-700 mb-2">
                      State <b className='text-red-600'>*</b> 
                    </label>
                    <input
                      type="text"
                      id="state"
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      placeholder="NY"
                      className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                        errors.state ? 'border-red-500 bg-red-50' : 'border-slate-300'
                      }`}
                    />
                    {errors.state && <p className="text-red-500 text-sm mt-1">{errors.state}</p>}
                  </div>

                  {/* Zip Code */}
                  <div>
                    <label htmlFor="zipCode" className="block text-sm font-medium text-slate-700 mb-2">
                      Zip Code <b className='text-red-600'>*</b> 
                    </label>
                    <input
                      type="text"
                      id="zipCode"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleInputChange}
                      placeholder="10001"
                      className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                        errors.zipCode ? 'border-red-500 bg-red-50' : 'border-slate-300'
                      }`}
                    />
                    {errors.zipCode && <p className="text-red-500 text-sm mt-1">{errors.zipCode}</p>}
                  </div>
                </div>
              </div>
            </div>

            {/* Terms and Conditions */}
            <div className="mb-12">
              <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-lg border border-slate-200">
                <input
                  type="checkbox"
                  id="agreeTerms"
                  name="agreeTerms"
                  checked={formData.agreeTerms}
                  onChange={handleInputChange}
                  className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer mt-1"
                />
                <label htmlFor="agreeTerms" className="text-sm text-slate-700 cursor-pointer flex-1">
                  I agree to the terms and conditions and privacy policy <b className='text-red-600'>*</b> 
                </label>
              </div>
              {errors.agreeTerms && <p className="text-red-500 text-sm mt-2">{errors.agreeTerms}</p>}
            </div>

            {/* Form Buttons */}
            <div className="flex gap-4 pt-8 border-t-2 border-slate-200">
              <button
                type="submit"
                disabled={!isFormValid()}
                className={`flex-1 py-3 px-6 rounded-lg font-semibold text-white transition ${
                  isFormValid()
                    ? 'bg-blue-600 hover:bg-blue-700 cursor-pointer'
                    : 'bg-slate-400 cursor-not-allowed opacity-50'
                }`}
              >
                Submit Registration
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="flex-1 py-3 px-6 rounded-lg font-semibold text-slate-700 bg-slate-200 hover:bg-slate-300 transition"
              >
                Reset Form
              </button>
            </div>
          </form>
        </div>

        {/* Footer */}
        <p className="text-center text-white text-sm mt-8">
          © 2025 Student Registration System. All fields marked with * are required.
        </p>
      </div>
    </div>
  );
};

export default StudentRegistrationForm;

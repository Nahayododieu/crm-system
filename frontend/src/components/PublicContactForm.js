import React, { useState } from 'react';
import axios from 'axios';

function PublicContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');  // ✅ FIXED: Added missing closing quote

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      const response = await axios.post('http://localhost:5000/api/leads/public', {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        message: formData.message
      });
      
      if (response.data.success) {
        setSubmitted(true);
        setFormData({ name: '', email: '', phone: '', message: '' });
      }
    } catch (err) {
      console.error('Submission error:', err);
      setError(err.response?.data?.message || 'Failed to submit. Please try again.');
    }
  };

  if (submitted) {
    return (
      <div className="form-container">
        <h2 style={{ color: '#28a745', textAlign: 'center' }}>✓ Thank You!</h2>
        <p style={{ textAlign: 'center' }}>Your message has been received. We'll contact you within 24 hours.</p>
        <button onClick={() => setSubmitted(false)} className="btn-submit" style={{ marginTop: '20px' }}>
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <div className="form-container">
      <h2 style={{ textAlign: 'center', color: '#667eea' }}>Contact Us</h2>
      {error && <p style={{ color: 'red', textAlign: 'center', marginBottom: '20px' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name *</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Email *</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Phone</label>
          <input type="text" name="phone" value={formData.phone} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>Message *</label>
          <textarea name="message" rows="4" value={formData.message} onChange={handleChange} required></textarea>
        </div>
        <button type="submit" className="btn-submit">Submit</button>
      </form>
    </div>
  );
}

export default PublicContactForm;
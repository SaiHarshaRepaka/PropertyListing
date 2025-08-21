import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PropertyApi from '../api/propertyApi';
import './AddListing.css';

const AddListing = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    location: '',
    description: ''
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }
    
    if (!formData.price.trim()) {
      newErrors.price = 'Price is required';
    } else if (isNaN(formData.price) || parseFloat(formData.price) <= 0) {
      newErrors.price = 'Price must be a positive number';
    }
    
    if (!formData.location.trim()) {
      newErrors.location = 'Location is required';
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      setSubmitting(true);
      
      try {
        const listingData = {
          ...formData,
          price: parseFloat(formData.price)
        };
        
        await PropertyApi.createListing(listingData);
        
        // Reset form
        setFormData({
          title: '',
          price: '',
          location: '',
          description: ''
        });
        
        // Show success message and redirect to homepage
        alert('Listing added successfully!');
        navigate('/');
      } catch (error) {
        console.error('Error creating listing:', error);
        alert('Error creating listing. Please try again.');
      } finally {
        setSubmitting(false);
      }
    }
  };

  return (
    <div className="add-listing">
      <h1>Add New Property Listing</h1>
      <form onSubmit={handleSubmit} className="listing-form">
        <div className="form-group">
          <label htmlFor="title">Title:</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className={errors.title ? 'error' : ''}
          />
          {errors.title && <span className="error-message">{errors.title}</span>}
        </div>
        
        <div className="form-group">
          <label htmlFor="price">Price:</label>
          <input
            type="text"
            id="price"
            name="price"
            value={formData.price}
            onChange={handleChange}
            className={errors.price ? 'error' : ''}
          />
          {errors.price && <span className="error-message">{errors.price}</span>}
        </div>
        
        <div className="form-group">
          <label htmlFor="location">Location:</label>
          <input
            type="text"
            id="location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            className={errors.location ? 'error' : ''}
          />
          {errors.location && <span className="error-message">{errors.location}</span>}
        </div>
        
        <div className="form-group">
          <label htmlFor="description">Description:</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            className={errors.description ? 'error' : ''}
            rows="5"
          />
          {errors.description && <span className="error-message">{errors.description}</span>}
        </div>
        
        <button type="submit" className="submit-button" disabled={submitting}>
          {submitting ? 'Adding Listing...' : 'Add Listing'}
        </button>
      </form>
    </div>
  );
};

export default AddListing;
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PropertyApi from '../api/propertyApi';
import './HomePage.css';

const HomePage = () => {
  const [listings, setListings] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchListings();
  }, []);

  const fetchListings = async () => {
    try {
      const data = await PropertyApi.getListings();
      setListings(data);
    } catch (error) {
      console.error('Error fetching listings:', error);
      // Fallback to mock data if API fails
      const mockListings = [
        {
          id: 1,
          title: "Beautiful Apartment in Downtown",
          price: 250000,
          location: "New York, NY",
          description: "A lovely apartment with great views of the city skyline."
        },
        {
          id: 2,
          title: "Cozy House with Garden",
          price: 450000,
          location: "San Francisco, CA",
          description: "Charming house with a beautiful garden and modern amenities."
        },
        {
          id: 3,
          title: "Luxury Villa by the Beach",
          price: 1200000,
          location: "Miami, FL",
          description: "Stunning villa with direct beach access and private pool."
        }
      ];
      setListings(mockListings);
    }
  };

  const handleSearch = async () => {
    if (searchTerm.trim() === '') {
      fetchListings();
      return;
    }
    
    try {
      const data = await PropertyApi.searchListings(searchTerm);
      setListings(data);
    } catch (error) {
      console.error('Error searching listings:', error);
    }
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      handleSearch();
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm]);

  return (
    <div className="home-page">
      <h1>Property Listings</h1>
      <div className="search-container">
        <input
          type="text"
          placeholder="Search listings..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>
      <div className="listings-container">
        {listings.map(listing => (
          <div key={listing.id} className="listing-card">
            <h2>{listing.title}</h2>
            <p className="price">${listing.price.toLocaleString()}</p>
            <p className="location">{listing.location}</p>
            <p className="description">{listing.description}</p>
            <Link to={`/listing/${listing.id}`} className="view-details-link">
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomePage;
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import PropertyApi from '../api/propertyApi';
import './ListingDetail.css';

const ListingDetail = () => {
  const { id } = useParams();
  const [listing, setListing] = useState(null);
  const [summary, setSummary] = useState([]);
  const [loadingSummary, setLoadingSummary] = useState(false);

  useEffect(() => {
    fetchListing();
  }, [id]);

  const fetchListing = async () => {
    try {
      const data = await PropertyApi.getListingById(id);
      if (data) {
        setListing(data);
      } else {
        // Fallback to mock data if API fails
        const mockListings = [
          {
            id: 1,
            title: "Beautiful Apartment in Downtown",
            price: 250000,
            location: "New York, NY",
            description: "A lovely apartment with great views of the city skyline. This spacious apartment features modern amenities, including a fully equipped kitchen, hardwood floors, and floor-to-ceiling windows that offer stunning views of the city. The building offers 24/7 concierge service, a fitness center, and a rooftop terrace."
          },
          {
            id: 2,
            title: "Cozy House with Garden",
            price: 450000,
            location: "San Francisco, CA",
            description: "Charming house with a beautiful garden and modern amenities. This lovely home features an open floor plan, gourmet kitchen, and a private backyard garden. The house has been recently renovated with high-end finishes and energy-efficient appliances. Located in a quiet neighborhood with easy access to parks, schools, and public transportation."
          },
          {
            id: 3,
            title: "Luxury Villa by the Beach",
            price: 1200000,
            location: "Miami, FL",
            description: "Stunning villa with direct beach access and private pool. This luxury villa features five bedrooms, six bathrooms, and over 5,000 square feet of living space. The property includes a private beach, infinity pool, hot tub, and outdoor kitchen. The interior features high ceilings, marble floors, and panoramic ocean views from every room."
          }
        ];

        const foundListing = mockListings.find(listing => listing.id === parseInt(id));
        setListing(foundListing);
      }
    } catch (error) {
      console.error('Error fetching listing:', error);
    }
  };

  const generateSummary = async () => {
    setLoadingSummary(true);
    
    try {
      const data = await PropertyApi.generateSummary(id);
      setSummary(data);
      setLoadingSummary(false);
    } catch (error) {
      console.error('Error generating summary:', error);
      // Fallback to mock summary if API fails
      const mockSummary = [
        `Prime location in ${listing.location} offers excellent value for $${listing.price.toLocaleString()}`,
        `${listing.title} features include: ${listing.description.substring(0, 50)}...`,
        "Highly recommended for investors and homebuyers alike"
      ];
      setSummary(mockSummary);
      setLoadingSummary(false);
    }
  };

  if (!listing) {
    return <div className="listing-detail">Listing not found</div>;
  }

  return (
    <div className="listing-detail">
      <h1>{listing.title}</h1>
      <p className="price">${listing.price.toLocaleString()}</p>
      <p className="location">{listing.location}</p>
      <div className="description">
        <h2>Description</h2>
        <p>{listing.description}</p>
      </div>
      <button onClick={generateSummary} disabled={loadingSummary} className="summary-button">
        {loadingSummary ? 'Generating Summary...' : 'Generate AI Summary'}
      </button>
      {summary.length > 0 && (
        <div className="ai-summary">
          <h2>AI Summary</h2>
          <ul>
            {summary.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ListingDetail;
const API_BASE_URL = 'http://localhost:5217'; // Default URL for .NET Core API

class PropertyApi {
  // Get all listings
  static async getListings() {
    try {
      const response = await fetch(`${API_BASE_URL}/listings`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Error fetching listings:', error);
      throw error;
    }
  }

  // Get listing by ID
  static async getListingById(id) {
    try {
      const intId = parseInt(id);
      const response = await fetch(`${API_BASE_URL}/listings/${intId}`);
      if (!response.ok) {
        if (response.status === 404) {
          return null;
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error(`Error fetching listing with ID ${id}:`, error);
      throw error;
    }
  }

  // Create a new listing
  static async createListing(listing) {
    try {
      const response = await fetch(`${API_BASE_URL}/listings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(listing),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error creating listing:', error);
      throw error;
    }
  }

  // Search listings by keyword
  static async searchListings(keyword) {
    try {
      const response = await fetch(`${API_BASE_URL}/listings/search/${encodeURIComponent(keyword)}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Error searching listings:', error);
      throw error;
    }
  }

  // Generate AI summary for a listing
  static async generateSummary(id) {
    try {
      const intId = parseInt(id);
      const response = await fetch(`${API_BASE_URL}/listings/${intId}/summary`, {
        method: 'POST',
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error(`Error generating summary for listing with ID ${id}:`, error);
      throw error;
    }
  }
}

export default PropertyApi;
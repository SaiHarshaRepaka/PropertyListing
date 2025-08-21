# Property Listing Platform

This is a minimal property listing platform built with React frontend and .NET Core API backend.

## Features

### Frontend (React)
- Homepage: Display a list of properties with a search bar
- Listing Detail page: Show property fields (title, price, location, description)
- Add Listing page: Form for title, price, location, description with validation
- Responsive design with CSS styling

### Backend (.NET Core API)
- GET /listings → Return all listings (in-memory store)
- POST /listings → Add a new listing
- GET /listings/:id → Return one listing
- POST /listings/:id/summary → Generate 3-bullet AI summary of the listing

## Project Structure

```
├── PropertyListingAPI/          # .NET Core API backend
│   ├── Controllers/             # API controllers
│   ├── Models/                  # Data models
│   ├── Services/                # Business logic
│   └── Program.cs              # Application entry point
├── PropertyListingAPI.Tests/    # Unit tests for the API
└── property-listing-frontend/   # React frontend
    ├── src/
    │   ├── components/          # React components
    │   ├── api/                 # API client
    │   └── App.js              # Main application component
    └── package.json            # Frontend dependencies
```

## AI vs Manual Contributions

### AI Automation Benefits

1. **Rapid Project Setup**
   - AI generated the initial project structure for both .NET Core API and React frontend
   - Automated creation of boilerplate code for controllers, models, and services
   - Quick setup of routing and navigation in React

2. **Code Generation**
   - AI generated the Property model and in-memory store implementation
   - Automated creation of API endpoints with proper HTTP methods
   - Generated form validation logic in React components
   - Created API client with all necessary methods

3. **Testing**
   - AI generated unit tests for the PropertyService
   - Automated creation of test cases for different scenarios

4. **UI Components**
   - AI generated CSS styling for all components
   - Created responsive layouts for property listings

### Manual Implementation

1. **API Integration**
   - Manual configuration of API client to connect to backend endpoints
   - Custom error handling and fallback mechanisms for API calls
   - Implementation of search functionality with debounce

2. **State Management**
   - Manual implementation of React state management for forms and listings
   - Custom logic for handling loading states during API calls

3. **Routing**
   - Manual setup of React Router with proper route definitions
   - Implementation of navigation between pages

4. **Form Validation**
   - Manual implementation of detailed validation rules for the add listing form
   - Custom error messaging and user feedback

5. **Testing**
   - Manual creation of test project structure
   - Custom configuration of test dependencies

## Getting Started

### Prerequisites
- .NET 9 SDK
- Node.js (v14 or later)
- npm (v6 or later)

### Backend Setup
1. Navigate to the API directory:
   ```
   cd PropertyListingAPI
   ```
2. Run the API:
   ```
   dotnet run
   ```
3. The API will be available at `http://localhost:5000`

### Frontend Setup
1. Navigate to the frontend directory:
   ```
   cd property-listing-frontend
   ```
2. Install dependencies:
   ```
   npm install
   ```
3. Start the development server:
   ```
   npm start
   ```
4. The frontend will be available at `http://localhost:3000`

### Running Tests
To run the API tests:
```
cd PropertyListingAPI.Tests
dotnet test
```

## API Endpoints

- `GET /listings` - Get all property listings
- `GET /listings/{id}` - Get a specific property listing by ID
- `POST /listings` - Create a new property listing
- `GET /listings/search/{keyword}` - Search property listings by keyword
- `POST /listings/{id}/summary` - Generate AI summary for a property listing

## Future Improvements

1. Add database persistence (SQL Server, PostgreSQL, etc.)
2. Implement user authentication and authorization
3. Add image upload functionality for property listings
4. Implement pagination for large datasets
5. Add more advanced search and filtering options
6. Create a more sophisticated AI summary generation using external AI services
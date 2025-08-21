import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import HomePage from './components/HomePage';
import ListingDetail from './components/ListingDetail';
import AddListing from './components/AddListing';

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <Link to="/">Home</Link>
          <Link to="/add">Add Listing</Link>
        </nav>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/listing/:id" element={<ListingDetail />} />
          <Route path="/add" element={<AddListing />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import LostItemPage from './pages/LostItemPage';
import FoundItemPage from './pages/FoundItemPage';
import MatchResultsPage from './pages/MatchResultsPage';
import MyReportsPage from './pages/MyReportsPage';
import ConnectionPage from './pages/ConnectionPage';
import ConfirmationPage from './pages/ConfirmationPage';

function App() {
  return (
    <Router>
      <Navbar />

      {/* space because navbar is fixed */}
      <div style={{ paddingTop: '90px' }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/lost-item" element={<LostItemPage />} />
          <Route path="/found-item" element={<FoundItemPage />} />
          {/* <Route path="/match-results/:reportType/:reportId" element={<MatchResultsPage />} /> */}
          {/* <Route path="/matches/:reportType/:reportId" element={<MatchResultsPage />} /> */}
          <Route path="/matches" element={<MatchResultsPage />} />
          <Route path="/my-reports" element={<MyReportsPage />} />
          {/* <Route path="/connection" element={<ConnectionPage />} /> */}
          <Route path="/connection/:matchId" element={<ConnectionPage />} />
          <Route path="/confirmation" element={<ConfirmationPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;



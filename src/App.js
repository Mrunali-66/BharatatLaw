import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import AuthPage from './AuthPage';
import BharatLawHomepage from './BharatLawHomepage';
import LegalSearchApp from './components/LegalSearchApp';
import SearchResults from './components/SearchResult';
import SectionDetail from './components/SectionDetail';
import ConnectToExpert from './ConnectToExpert';
import ContactPage from './ContactUs';
import BharatLawsAbout from './AboutUs';
import ServicesPage from './Services';
import './i18n';

function App() {
  const [ipcSections, setIpcSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);

  useEffect(() => {
    fetch('/ipcSections.json')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setIpcSections(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load ipcSections.json:', err);
        setLoadError('Failed to load legal data. Please try again later.');
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="p-4 text-gray-500">Loading legal data...</div>;
  }

  if (loadError) {
    return <div className="p-4 text-red-600">{loadError}</div>;
  }

 return (
    <Router>
      <Routes>
        <Route path="/" element={<AuthPage />} ></Route>
        <Route path="/home" element={<BharatLawHomepage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/search" element={<LegalSearchApp />} />
        <Route path="/results" element={<SearchResults />} />
        <Route path="/connect-expert" element={<ConnectToExpert />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/about" element={<BharatLawsAbout />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/section/:slug" element={<SectionDetail ipcSections={[]} />} />
        <Route path="*" element={<AuthPage />} />
      </Routes>
    </Router>
  );
}

export default App;
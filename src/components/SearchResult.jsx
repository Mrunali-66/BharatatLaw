import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu, X } from 'lucide-react';

const SearchResult = () => {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const [ipcSections, setIpcSections] = useState([]);
  const [results, setResults] = useState([]);
  const [query, setQuery] = useState('');
  const [language, setLanguage] = useState('en');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Load JSON from public folder
  useEffect(() => {
    fetch('/ipcSections.json') // ✅ fetch from /public
      .then((res) => res.json())
      .then((data) => setIpcSections(data))
      .catch((err) => console.error('Error loading ipcSections.json:', err));
  }, []);

  // Handle search from query string
  useEffect(() => {
    if (ipcSections.length === 0) return; // Wait until data is loaded

    const params = new URLSearchParams(location.search);
    const searchQuery = params.get('query') || '';
    setQuery(searchQuery);

    const filtered = ipcSections.filter((section) =>
      section.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      section.short_title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    setResults(filtered);
  }, [location.search, ipcSections]);

  const handleLanguageChange = (e) => {
    const lang = e.target.value;
    setLanguage(lang);
    i18n.changeLanguage(lang);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <div className="p-4">
      {/* Header with Language Selector */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-bold mb-2">{t('ipcSectionsSearch')}</h2>
          <p className="mb-4">
            {results.length} {t('resultsFoundFor')} "{query}"
          </p>
        </div>
        
        {/* Desktop Language Selector */}
        <div className="hidden md:flex items-center">
          <select
            className="bg-indigo-800 text-white py-1 px-2 rounded border border-indigo-700"
            value={language}
            onChange={handleLanguageChange}
            aria-label="Select Language"
          >
            <option value="en">English</option>
            <option value="hi">हिंदी</option>
            <option value="mr">मराठी</option>
            <option value="bn">বাংলা</option>
            <option value="ta">தমிழ்</option>
            <option value="te">తెలుగు</option>
            <option value="gu">ગુજરાતી</option>
            <option value="kn">ಕನ್ನಡ</option>
            <option value="ml">മലയാളം</option>
            <option value="or">ଓଡ଼ିଆ</option>
            <option value="pa">ਪੰਜਾਬੀ</option>
            <option value="ur">اردو</option>
            <option value="as">অসমীয়া</option>
          </select>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={toggleMobileMenu}
            className="inline-flex items-center justify-center p-2 rounded-md text-indigo-800 hover:bg-indigo-100 focus:outline-none"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Language Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden mb-6" role="menu" aria-label="Mobile language menu">
          <div className="px-2 pt-2 pb-3 space-y-1 bg-indigo-100 rounded-lg">
            <select
              className="bg-indigo-700 text-white py-1 px-2 rounded border border-indigo-600 w-full"
              value={language}
              onChange={handleLanguageChange}
              aria-label="Select Language"
            >
              <option value="en">English</option>
              <option value="hi">हिंदी</option>
              <option value="mr">मराठी</option>
              <option value="bn">বাংলা</option>
              <option value="ta">தமிழ்</option>
              <option value="te">తెలుగు</option>
              <option value="gu">ગુજરાતી</option>
              <option value="kn">ಕನ್ನಡ</option>
              <option value="ml">മലയാളം</option>
              <option value="or">ଓଡ଼ିଆ</option>
              <option value="pa">ਪੰਜਾਬੀ</option>
              <option value="ur">اردو</option>
              <option value="as">অসমীয়া</option>
            </select>
          </div>
        </div>
      )}

      {results.length === 0 && query && (
        <p className="text-gray-500 italic">{t('noResultsFound')}</p>
      )}
      <ul className="space-y-2">
        {results.map((section, index) => (
          <li key={index} className="border p-2 rounded shadow">
            <h3 className="font-semibold">{section.title}</h3>
            <p className="text-sm text-gray-600">{section.short_title}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SearchResult;
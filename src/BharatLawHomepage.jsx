import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  BookOpen,
  MessageCircle,
  Globe,
  Menu,
  X,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

const BharatLawHomepage = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t, i18n } = useTranslation();

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleSearchClick = () => {
    window.location.href = '/search';
  };

  const handleLanguageChange = (e) => {
    i18n.changeLanguage(e.target.value);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Bar */}
      <nav
        className="bg-indigo-900 text-white shadow-md"
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex items-center text-2xl font-bold">
                <img
                  src="/src/assets/logo.png"
                  alt="भारतLaw - AI-powered Legal Support"
                  className="h-8 w-8 mr-3"
                  loading="lazy"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
                <span className="mr-2">भारतLaw</span>
              </div>
            </div>

            <div className="hidden md:flex items-center space-x-4">
              <Link
                to="/home"
                className="px-3 py-2 rounded-md text-sm font-medium hover:bg-indigo-800"
              >
                {t('home')}
              </Link>
              <Link
                to="/services"
                className="px-3 py-2 rounded-md text-sm font-medium hover:bg-indigo-800"
              >
                {t('Services')}
              </Link>
              <Link
                to="/connect-expert"
                className="px-3 py-2 rounded-md text-sm font-medium hover:bg-indigo-800"
              >
                {t('Experts')}
              </Link>
              <Link
                to="/about"
                className="px-3 py-2 rounded-md text-sm font-medium hover:bg-indigo-800"
              >
                {t('About Us')}
              </Link>
              <Link
                to="/contact"
                className="px-3 py-2 rounded-md text-sm font-medium hover:bg-indigo-800"
              >
                {t('Contact Us')}
              </Link>
              <Link
                to="/auth"
                className="ml-2 px-3 py-2 bg-indigo-600 rounded-md text-sm font-medium hover:bg-indigo-500"
              >
                {t('signInRegister')}
              </Link>
            </div>


            <div className="hidden md:flex items-center">
              <select
                className="bg-indigo-800 text-white py-1 px-2 rounded border border-indigo-700"
                value={i18n.language}
                onChange={handleLanguageChange}
                aria-label={t('selectLanguage')}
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

            <div className="md:hidden flex items-center">
              <button
                onClick={toggleMobileMenu}
                className="inline-flex items-center justify-center p-2 rounded-md text-white hover:bg-indigo-800 focus:outline-none"
                aria-expanded={mobileMenuOpen}
                aria-label={mobileMenuOpen ? t('closeMenu') : t('openMenu')}
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

      

      {/* Inside your component's return or JSX: */}

      {mobileMenuOpen && (
        <div className="md:hidden" role="menu" aria-label="Mobile menu">
          <div className="px-2 pt-2 pb-3 space-y-1 bg-indigo-800">
            <Link
              to="/"
              className="block px-3 py-2 rounded-md text-white font-medium hover:bg-indigo-700"
              role="menuitem"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t('home')}
            </Link>
            <Link
              to="/services"
              className="block px-3 py-2 rounded-md text-white font-medium hover:bg-indigo-700"
              role="menuitem"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t('services')}
            </Link>
            <Link
              to="/resources"
              className="block px-3 py-2 rounded-md text-white font-medium hover:bg-indigo-700"
              role="menuitem"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t('resources')}
            </Link>
            <Link
              to="/connect-expert"
              className="block px-3 py-2 rounded-md text-white font-medium hover:bg-indigo-700"
              role="menuitem"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t('expert')}
            </Link>
            <Link
              to="/about"
              className="block px-3 py-2 rounded-md text-white font-medium hover:bg-indigo-700"
              role="menuitem"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t('about')}
            </Link>
            <Link
              to="/contact"
              className="block px-3 py-2 rounded-md text-white font-medium hover:bg-indigo-700"
              role="menuitem"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t('contact')}
            </Link>
            <Link
              to="/auth"
              className="block px-3 py-2 rounded-md text-white font-medium bg-indigo-600 hover:bg-indigo-500 mt-2"
              role="menuitem"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t('signInRegister')}
            </Link>

            <select
              className="mt-3 bg-indigo-700 text-white py-1 px-2 rounded border border-indigo-600 w-full"
              value={i18n.language}
              onChange={handleLanguageChange}
              aria-label={t('selectLanguage')}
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

      </nav>

      {/* Hero Section */}
      <div className="bg-indigo-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-5xl md:text-6xl">भारतLaw</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8">{t('aiPoweredLegalSupport')}</p>
          <p className="text-lg max-w-3xl mx-auto mb-8">{t('legalAssistanceDescription')}</p>

          {/* Search Button */}
          <div className="max-w-2xl mx-auto">
            <button
              onClick={handleSearchClick}
              className="bg-indigo-600 hover:bg-indigo-700 px-8 py-4 rounded-lg flex items-center justify-center mx-auto text-lg font-semibold transition-colors duration-200"
              aria-label="Search the Law"
            >
              <Search size={24} className="mr-3" />
              Search the Law
            </button>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">{t('ourServices')}</h2>
          <p className="text-xl text-gray-600 mb-12">{t('servicesDescription')}</p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-6 rounded-lg shadow-md border border-gray-200">
              <div className="p-3 bg-indigo-100 rounded-full mb-4 inline-block">
                <Globe className="h-8 w-8 text-indigo-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{t('multilingualSupport')}</h3>
              <p className="text-gray-600">{t('multilingualSupportDesc')}</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg shadow-md border border-gray-200">
              <div className="p-3 bg-indigo-100 rounded-full mb-4 inline-block">
                <BookOpen className="h-8 w-8 text-indigo-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{t('simplifiedLegalContent')}</h3>
              <p className="text-gray-600">{t('simplifiedLegalContentDesc')}</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg shadow-md border border-gray-200">
              <div className="p-3 bg-indigo-100 rounded-full mb-4 inline-block">
                <MessageCircle className="h-8 w-8 text-indigo-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{t('aiLegalAssistant')}</h3>
              <p className="text-gray-600">{t('aiLegalAssistantDesc')}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-indigo-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">{t('getStartedToday')}</h2>
          <p className="text-xl mb-8">{t('joinThousands')}</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="/auth"
              className="bg-white text-indigo-700 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100"
            >
              {t('startUsingNow')}
            </a>
            <button className="bg-transparent border-2 border-white font-semibold px-6 py-3 rounded-lg hover:bg-indigo-800">
              {t('learnMore')}
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">भारतLaw</h3>
              <p className="text-gray-300">{t('footerDescription')}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">{t('quickLinks')}</h4>
              <ul>
                <li><a href="/" className="hover:underline">{t('home')}</a></li>
                <li><a href="/services" className="hover:underline">{t('services')}</a></li>
                <li><a href="/resources" className="hover:underline">{t('resources')}</a></li>
                <li><a href="/expert" className="hover:underline">{t('expert')}</a></li>
                <li><a href="/contact" className="hover:underline">{t('contact')}</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">{t('legalResources')}</h4>
              <ul>
                <li><a href="/privacy" className="hover:underline">{t('privacyPolicy')}</a></li>
                <li><a href="/terms" className="hover:underline">{t('termsConditions')}</a></li>
                <li><a href="/help" className="hover:underline">{t('helpSupport')}</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">{t('contactUs')}</h4>
              <address className="not-italic text-gray-300">
                123 Legal St.<br />
                New Delhi, India<br />
                Email: <a href="mailto:support@bharatlaw.in" className="underline">support@bharatlaw.in</a><br />
                Phone: +91 12345 67890
              </address>
            </div>
          </div>
          <div className="mt-8 text-center text-gray-400 text-sm">
            © {new Date().getFullYear()} भारतLaw. {t('allRightsReserved')}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default BharatLawHomepage;
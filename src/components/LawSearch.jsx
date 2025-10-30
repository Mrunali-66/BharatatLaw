import React, { useEffect, useState } from 'react';
import { Menu, X, Globe } from 'lucide-react';

function LawSearch() {
  const [ipcData, setIpcData] = useState([]);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [language, setLanguage] = useState('en');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Translation object
  const translations = {
    en: {
      searchPlaceholder: "Type your legal issue...",
      noResults: "No matching sections found.",
      description: "Description",
      legalText: "Legal Text",
      section: "Section",
      resultsFound: "results found for",
      selectLanguage: "Select Language",
      searching: "Searching...",
      loadingData: "Loading legal data...",
      errorLoading: "Error loading data. Please try again."
    },
    hi: {
      searchPlaceholder: "अपनी कानूनी समस्या टाइप करें...",
      noResults: "कोई मेल खाने वाले अनुभाग नहीं मिले।",
      description: "विवरण",
      legalText: "कानूनी पाठ",
      section: "धारा",
      resultsFound: "के लिए परिणाम मिले",
      selectLanguage: "भाषा चुनें",
      searching: "खोज रहे हैं...",
      loadingData: "कानूनी डेटा लोड हो रहा है...",
      errorLoading: "डेटा लोड करने में त्रुटि। कृपया पुनः प्रयास करें।"
    },
    mr: {
      searchPlaceholder: "तुमची कायदेशीर समस्या टाइप करा...",
      noResults: "कोणतेही जुळणारे विभाग सापडले नाहीत.",
      description: "वर्णन",
      legalText: "कायदेशीर मजकूर",
      section: "कलम",
      resultsFound: "साठी परिणाम सापडले",
      selectLanguage: "भाषा निवडा",
      searching: "शोधत आहे...",
      loadingData: "कायदेशीर डेटा लोड होत आहे...",
      errorLoading: "डेटा लोड करण्यात त्रुटी. कृपया पुन्हा प्रयत्न करा."
    },
    bn: {
      searchPlaceholder: "আপনার আইনি সমস্যা টাইপ করুন...",
      noResults: "কোন মিলানো বিভাগ পাওয়া যায়নি।",
      description: "বর্ণনা",
      legalText: "আইনি পাঠ",
      section: "ধারা",
      resultsFound: "এর জন্য ফলাফল পাওয়া গেছে",
      selectLanguage: "ভাষা নির্বাচন করুন",
      searching: "অনুসন্ধান করা হচ্ছে...",
      loadingData: "আইনি তথ্য লোড হচ্ছে...",
      errorLoading: "ডেটা লোড করতে ত্রুটি। দয়া করে আবার চেষ্টা করুন।"
    },
    ta: {
      searchPlaceholder: "உங்கள் சட்டப் பிரச்சனையை தட்டச்சு செய்யுங்கள்...",
      noResults: "பொருத்தமான பிரிவுகள் இல்லை.",
      description: "விளக்கம்",
      legalText: "சட்ட உரை",
      section: "பிரிவு",
      resultsFound: "க்கான முடிவுகள் கிடைத்தன",
      selectLanguage: "மொழி தேர்ந்தெடுக்கவும்",
      searching: "தேடுகிறது...",
      loadingData: "சட்ட தரவு ஏற்றப்படுகிறது...",
      errorLoading: "தரவு ஏற்றுவதில் பிழை. மீண்டும் முயற்சிக்கவும்."
    },
    te: {
      searchPlaceholder: "మీ న్యాయ సమస్యను టైప్ చేయండి...",
      noResults: "సరిపోలే విభాగాలు కనుగొనబడలేదు.",
      description: "వివరణ",
      legalText: "న్యాయ గ్రంథం",
      section: "సెక్షన్",
      resultsFound: "కోసం ఫలితాలు దొరికాయి",
      selectLanguage: "భాష ఎంచుకోండి",
      searching: "వెతుకుతోంది...",
      loadingData: "న్యాయ డేటా లోడ్ అవుతోంది...",
      errorLoading: "డేటా లోడ్ చేయడంలో లోపం. దయచేసి మళ్లీ ప్రయత్నించండి."
    },
    gu: {
      searchPlaceholder: "તમારી કાનૂની સમસ્યા ટાઈપ કરો...",
      noResults: "કોઈ મેળ ખાતા વિભાગો મળ્યા નથી.",
      description: "વર્ણન",
      legalText: "કાનૂની ટેક્સ્ટ",
      section: "કલમ",
      resultsFound: "માટે પરિણામો મળ્યા",
      selectLanguage: "ભાષા પસંદ કરો",
      searching: "શોધી રહ્યા છીએ...",
      loadingData: "કાનૂની ડેટા લોડ થઈ રહ્યો છે...",
      errorLoading: "ડેટા લોડ કરવામાં ભૂલ. કૃપા કરીને ફરી પ્રયાસ કરો."
    },
    kn: {
      searchPlaceholder: "ನಿಮ್ಮ ಕಾನೂನು ಸಮಸ್ಯೆಯನ್ನು ಟೈಪ್ ಮಾಡಿ...",
      noResults: "ಯಾವುದೇ ಹೊಂದಾಣಿಕೆಯ ವಿಭಾಗಗಳು ಕಂಡುಬಂದಿಲ್ಲ.",
      description: "ವಿವರಣೆ",
      legalText: "ಕಾನೂನು ಪಠ್ಯ",
      section: "ವಿಭಾಗ",
      resultsFound: "ಗಾಗಿ ಫಲಿತಾಂಶಗಳು ಸಿಕ್ಕಿವೆ",
      selectLanguage: "ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ",
      searching: "ಹುಡುಕುತ್ತಿದೆ...",
      loadingData: "ಕಾನೂನು ಡೇಟಾ ಲೋಡ್ ಆಗುತ್ತಿದೆ...",
      errorLoading: "ಡೇಟಾ ಲೋಡ್ ಮಾಡುವಲ್ಲಿ ದೋಷ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ."
    },
    ml: {
      searchPlaceholder: "നിങ്ങളുടെ നിയമപരമായ പ്രശ്നം ടൈപ്പ് ചെയ്യുക...",
      noResults: "പൊരുത്തപ്പെടുന്ന വിഭാഗങ്ങൾ കണ്ടെത്തിയില്ല.",
      description: "വിവരണം",
      legalText: "നിയമ പാഠം",
      section: "വിഭാഗം",
      resultsFound: "എന്നതിനുള്ള ഫലങ്ങൾ കണ്ടെത്തി",
      selectLanguage: "ഭാഷ തിരഞ്ഞെടുക്കുക",
      searching: "തിരയുന്നു...",
      loadingData: "നിയമ ഡാറ്റ ലോഡ് ചെയ്യുന്നു...",
      errorLoading: "ഡാറ്റ ലോഡ് ചെയ്യുന്നതിൽ പിശക്. ദയവായി വീണ്ടും ശ്രമിക്കുക."
    },
    pa: {
      searchPlaceholder: "ਆਪਣੀ ਕਾਨੂੰਨੀ ਸਮੱਸਿਆ ਟਾਈਪ ਕਰੋ...",
      noResults: "ਕੋਈ ਮੇਲ ਖਾਂਦੇ ਸੈਕਸ਼ਨ ਨਹੀਂ ਮਿਲੇ।",
      description: "ਵਿਸ਼ੇਸ਼ਤਾ",
      legalText: "ਕਾਨੂੰਨੀ ਪਾਠ",
      section: "ਸੈਕਸ਼ਨ",
      resultsFound: "ਲਈ ਨਤੀਜੇ ਮਿਲੇ",
      selectLanguage: "ਭਾਸ਼ਾ ਚੁਣੋ",
      searching: "ਖੋਜ ਰਹੇ ਹਾਂ...",
      loadingData: "ਕਾਨੂੰਨੀ ਡੇਟਾ ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...",
      errorLoading: "ਡੇਟਾ ਲੋਡ ਕਰਨ ਵਿੱਚ ਗਲਤੀ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।"
    },
    ur: {
      searchPlaceholder: "اپنا قانونی مسئلہ ٹائپ کریں...",
      noResults: "کوئی میچنگ سیکشن نہیں ملا۔",
      description: "تفصیل",
      legalText: "قانونی متن",
      section: "سیکشن",
      resultsFound: "کے لیے نتائج ملے",
      selectLanguage: "زبان منتخب کریں",
      searching: "تلاش کر رہے ہیں...",
      loadingData: "قانونی ڈیٹا لوڈ ہو رہا ہے...",
      errorLoading: "ڈیٹا لوڈ کرنے میں خرابی۔ براہ کرم دوبارہ کوشش کریں۔"
    }
  };

  // Get current translation
  const t = (key) => translations[language]?.[key] || translations['en'][key] || key;

  // Language options
  const languageOptions = [
    { code: 'en', name: 'English', nativeName: 'English' },
    { code: 'hi', name: 'Hindi', nativeName: 'हिंदी' },
    { code: 'mr', name: 'Marathi', nativeName: 'मराठी' },
    { code: 'bn', name: 'Bengali', nativeName: 'বাংলা' },
    { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
    { code: 'te', name: 'Telugu', nativeName: 'తెలుగు' },
    { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી' },
    { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
    { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം' },
    { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ' },
    { code: 'ur', name: 'Urdu', nativeName: 'اردو' }
  ];

  // Load data from /public/ipc.json
  useEffect(() => {
    fetch('/ipc.json')
      .then(res => {
        if (!res.ok) throw new Error('Failed to load JSON');
        return res.json();
      })
      .then(data => {
        console.log('✅ IPC Data Loaded:', data);
        setIpcData(data);
      })
      .catch(err => {
        console.error('❌ Error loading ipc.json:', err);
      });
  }, []);

  const searchIPC = (text) => {
    const q = text.toLowerCase();
    console.log('🔍 Searching for:', q);

    const matches = ipcData.filter(item => {
      return (
        item.title?.toLowerCase().includes(q) ||
        item.short_title?.toLowerCase().includes(q) ||
        item.description?.toLowerCase().includes(q) ||
        item.text?.toLowerCase().includes(q) ||
        item.explanation?.toLowerCase().includes(q) ||
        item.purpose?.description?.toLowerCase().includes(q) ||
        item.constitutional_context?.transparency?.toLowerCase().includes(q) ||
        item.modern_debates?.digital_records?.toLowerCase().includes(q) ||
        item.keywords?.some(k => k.toLowerCase().includes(q)) ||
        item.notes?.some(n => n.toLowerCase().includes(q)) ||
        item.significant_applications?.some(app => app.toLowerCase().includes(q)) ||
        item.implications?.some(imp =>
          imp.implication?.toLowerCase().includes(q) ||
          imp.explanation?.toLowerCase().includes(q)
        ) ||
        item.related_sections?.some(sec =>
          sec.title?.toLowerCase().includes(q)
        )
      );
    });

    console.log('✅ Matches found:', matches.length);
    setResults(matches);
  };

  const handleLanguageChange = (e) => {
    const newLanguage = e.target.value;
    setLanguage(newLanguage);
    setMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const currentLanguageOption = languageOptions.find(lang => lang.code === language);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto p-4">
        {/* Header with Language Selector */}
        <div className="flex justify-between items-center mb-6 bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center">
            <Globe className="w-6 h-6 text-blue-600 mr-2" />
            <h1 className="text-2xl font-bold text-gray-800">Legal Search</h1>
          </div>
          
          {/* Desktop Language Selector */}
          <div className="hidden md:flex items-center space-x-2">
            <label htmlFor="language-select" className="text-sm text-gray-600">
              {t('selectLanguage')}:
            </label>
            <select
              id="language-select"
              className="bg-blue-600 text-white py-2 px-3 rounded-lg border-0 focus:ring-2 focus:ring-blue-400 focus:outline-none"
              value={language}
              onChange={handleLanguageChange}
              aria-label={t('selectLanguage')}
            >
              {languageOptions.map(lang => (
                <option key={lang.code} value={lang.code}>
                  {lang.nativeName}
                </option>
              ))}
            </select>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMobileMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-blue-600 hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Language Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mb-6 bg-blue-50 rounded-lg p-4" role="menu">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('selectLanguage')}
            </label>
            <select
              className="w-full bg-blue-600 text-white py-2 px-3 rounded-lg border-0 focus:ring-2 focus:ring-blue-400 focus:outline-none"
              value={language}
              onChange={handleLanguageChange}
              aria-label={t('selectLanguage')}
            >
              {languageOptions.map(lang => (
                <option key={lang.code} value={lang.code}>
                  {lang.nativeName}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Search Input */}
        <div className="mb-6">
          <div className="relative">
            <input
              type="text"
              value={query}
              placeholder={t('searchPlaceholder')}
              onChange={(e) => {
                const value = e.target.value;
                setQuery(value);
                searchIPC(value);
              }}
              className="w-full p-4 pr-12 text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
              dir={language === 'ur' ? 'rtl' : 'ltr'}
            />
            <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
              <div className="w-6 h-6 text-gray-400">
                🔍
              </div>
            </div>
          </div>
        </div>

        {/* Results Count */}
        {query && (
          <div className="mb-4 text-center">
            <p className="text-gray-600">
              <span className="font-semibold text-blue-600">{results.length}</span> {t('resultsFound')} "<span className="font-medium">{query}</span>"
            </p>
          </div>
        )}

        {/* No Results Message */}
        {query && results.length === 0 && (
          <div className="text-center py-8">
            <p className="text-red-600 text-lg">{t('noResults')}</p>
          </div>
        )}

        {/* Search Results */}
        <div className="space-y-4">
          {results.map(section => (
            <div 
              key={section.section_number} 
              className="bg-white rounded-lg shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow duration-200"
            >
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-xl font-bold text-blue-700">
                  {t('section')} {section.section_number}
                </h2>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                  IPC
                </span>
              </div>
              
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                {section.title}
              </h3>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-700 mb-2">
                    {t('description')}:
                  </h4>
                  <p className="text-gray-600 leading-relaxed">
                    {section.description}
                  </p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-700 mb-2">
                    {t('legalText')}:
                  </h4>
                  <div className="bg-gray-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
                    <p className="text-gray-800 italic leading-relaxed">
                      {section.text}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Loading state */}
        {ipcData.length === 0 && (
          <div className="text-center py-12">
            <div className="animate-pulse">
              <div className="w-8 h-8 bg-blue-500 rounded-full mx-auto mb-4"></div>
              <p className="text-gray-500">{t('loadingData')}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default LawSearch;
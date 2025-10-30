import React from 'react';
import { useTranslation } from 'react-i18next';

const LanguageSelector = () => {
  const { t, i18n } = useTranslation();

  const languages = [
    { code: 'en', labelKey: 'language.english' },
    { code: 'hi', labelKey: 'language.hindi' },
    { code: 'bn', labelKey: 'language.bengali' },
    { code: 'ta', labelKey: 'language.tamil' },
    { code: 'te', labelKey: 'language.telugu' },
    // Add more if needed
  ];

  const changeLanguage = (e) => {
    i18n.changeLanguage(e.target.value);
  };

  return (
    <select
      onChange={changeLanguage}
      value={i18n.language}
      className="bg-indigo-800 text-white py-1 px-2 rounded border border-indigo-700"
    >
      {languages.map(({ code, labelKey }) => (
        <option key={code} value={code}>
          {t(labelKey)}
        </option>
      ))}
    </select>
  );
};

export default LanguageSelector;
import React, { useEffect, useState } from 'react';
import ipcSections from '../data/ipcSections.json'; // If placed in src/data/

const BharatLawHomepage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();

    const query = searchQuery.toLowerCase();

    const results = ipcSections.filter(section =>
      section.title.toLowerCase().includes(query) ||
      section.content.toLowerCase().includes(query) ||
      section.keywords.some(keyword => keyword.toLowerCase().includes(query))
    );

    setSearchResults(results);
  };

  return (
    <div>
      {/* Search bar */}
      <form onSubmit={handleSearchSubmit}>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search legal terms..."
        />
        <button type="submit">Search</button>
      </form>

      {/* Search Results */}
      <div className="mt-6">
        {searchResults.length === 0 && searchQuery && <p>No results found.</p>}
        {searchResults.map((section) => (
          <div key={section.id} className="border p-4 mb-4 rounded shadow">
            <h3 className="text-xl font-bold">{section.title}</h3>
            <p className="mt-2">{section.content}</p>

            {section.cases && section.cases.length > 0 && (
              <div className="mt-4">
                <h4 className="font-semibold">Related Cases:</h4>
                <ul className="list-disc ml-6">
                  {section.cases.map((c, idx) => (
                    <li key={idx}>
                      <strong>{c.name}</strong>: {c.summary}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default BharatLawHomepage;
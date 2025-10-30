import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function SectionPage() {
  const [sections, setSections] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  // Fetch sections from JSON on component mount
  useEffect(() => {
    fetch('/ipcSections.json')
      .then((response) => response.json())
      .then((data) => setSections(data))
      .catch((error) => console.error('Error loading sections:', error));
  }, []);

  // Safe search filter
  const filteredSections = sections.filter((section) => {
    const title = section?.title?.toLowerCase() || '';
    const shortTitle = section?.short_title?.toLowerCase() || '';
    const number = section?.section_number?.toString() || '';
    const term = searchTerm.toLowerCase();

    return (
      title.includes(term) ||
      shortTitle.includes(term) ||
      number.includes(term)
    );
  });

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Indian Penal Code Sections</h1>

      <input
        type="text"
        placeholder="Search by title or section number"
        className="w-full p-2 border border-gray-300 rounded mb-4"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <ul className="space-y-2 mb-6">
        {filteredSections.map((section) => (
          <li key={section.section_number} className="p-3 border rounded hover:bg-gray-100">
            <Link to={`/section/${section.section_number}`}>
              <strong>Section {section.section_number}</strong>: {section.short_title}
            </Link>
          </li>
        ))}
      </ul>

      {filteredSections.length === 0 && (
        <p className="text-gray-500">No sections found matching your search.</p>
      )}
    </div>
  );
}
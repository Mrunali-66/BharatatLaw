import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';

const slugify = (text) =>
  text?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

export default function SectionDetail({ ipcSections }) {
  const { slug } = useParams();
  const [section, setSection] = useState(null);

  useEffect(() => {
    if (!ipcSections.length) return;

    const found = ipcSections.find((sec) => slugify(sec.short_title) === slug);
    setSection(found);
  }, [slug, ipcSections]);

  if (!ipcSections.length) return <div className="p-4 text-gray-600">Loading sections...</div>;
  if (!section) return <div className="p-4 text-red-600">Section not found.</div>;

  // ... your existing rendering logic for section details below
}
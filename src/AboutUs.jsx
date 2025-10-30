import React, { useState, useEffect } from 'react';
import { Scale, BookOpen, Users, Shield, Search, ChevronRight, Award, Target, Eye, Heart } from 'lucide-react';

export default function BharatLawsAbout() {
  const [activeSection, setActiveSection] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedChapter, setSelectedChapter] = useState(null);
  const [visibleStats, setVisibleStats] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisibleStats(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const ipcChapters = [
    {
      id: 1,
      title: "Introduction (Sections 1-5)",
      description: "General provisions and territorial extent of the code",
      sections: "5 sections",
      color: "bg-blue-500",
      details: "Covers the title, extent of operation, punishment of offences committed within India, and extension of code to extra-territorial offences."
    },
    {
      id: 2,
      title: "General Explanations (Sections 6-52A)",
      description: "Definitions and general explanations",
      sections: "47 sections",
      color: "bg-indigo-500",
      details: "Contains definitions of key terms like 'person', 'man', 'woman', 'death', 'voluntarily', 'dishonestly', etc."
    },
    {
      id: 3,
      title: "Punishments (Sections 53-75)",
      description: "Types of punishments and their application",
      sections: "23 sections",
      color: "bg-purple-500",
      details: "Details various punishments including death, imprisonment for life, simple and rigorous imprisonment, forfeiture of property, and fine."
    },
    {
      id: 4,
      title: "General Exceptions (Sections 76-106)",
      description: "Circumstances under which acts are not offences",
      sections: "31 sections",
      color: "bg-pink-500",
      details: "Covers judicial acts, accidents, self-defense, consent, good faith, necessity, and other general exceptions."
    },
    {
      id: 5,
      title: "Abetment (Sections 107-120)",
      description: "Instigation, conspiracy, and aiding offences",
      sections: "14 sections",
      color: "bg-red-500",
      details: "Defines abetment by instigation, conspiracy, or intentional aiding, and punishment for abetment of various offences."
    },
    {
      id: 6,
      title: "Criminal Conspiracy (Sections 120A-120B)",
      description: "Agreement to commit offences",
      sections: "2 sections",
      color: "bg-orange-500",
      details: "Defines criminal conspiracy and its punishment when two or more persons agree to commit an offence."
    },
    {
      id: 7,
      title: "Offences Against State (Sections 121-130)",
      description: "Waging war, sedition, and related offences",
      sections: "10 sections",
      color: "bg-amber-500",
      details: "Covers waging war against the Government, sedition, promoting enmity between classes, and related state offences."
    },
    {
      id: 8,
      title: "Public Tranquility (Sections 141-160)",
      description: "Unlawful assembly, rioting, and public order",
      sections: "20 sections",
      color: "bg-yellow-500",
      details: "Deals with unlawful assembly, rioting, affray, and other offences affecting public tranquility."
    }
  ];

  const keyFeatures = [
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "Comprehensive Coverage",
      description: "Complete database of all 511 sections of the Indian Penal Code with detailed explanations and case references."
    },
    {
      icon: <Search className="w-8 h-8" />,
      title: "Smart Search",
      description: "Advanced search functionality to quickly find specific sections, keywords, or legal concepts across the entire IPC."
    },
    {
      icon: <Scale className="w-8 h-8" />,
      title: "Legal Precedents",
      description: "Access to landmark judgments and legal precedents related to each section for better understanding."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Expert Commentary",
      description: "Professional commentary and analysis by experienced legal practitioners and scholars."
    }
  ];

  const stats = [
    { number: "511", label: "IPC Sections", icon: <BookOpen className="w-6 h-6" /> },
    { number: "23", label: "Chapters", icon: <Shield className="w-6 h-6" /> },
    { number: "1860", label: "Year Enacted", icon: <Award className="w-6 h-6" /> },
    { number: "10K+", label: "Case References", icon: <Users className="w-6 h-6" /> }
  ];

  const filteredChapters = ipcChapters.filter(chapter =>
    chapter.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    chapter.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-900">
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <div className="flex items-center justify-center mb-6">
              <Scale className="w-16 h-16 text-yellow-400 mr-4" />
              <h1 className="text-5xl md:text-7xl font-bold text-white">
                BharatLaws
              </h1>
            </div>
            <p className="text-xl md:text-2xl text-blue-100 max-w-4xl mx-auto mb-8">
              Your comprehensive digital companion for understanding the Indian Penal Code
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-full px-6 py-2 text-white border border-white border-opacity-20">
                <span className="font-semibold">Est. 1860</span>
              </div>
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-full px-6 py-2 text-white border border-white border-opacity-20">
                <span className="font-semibold">511 Sections</span>
              </div>
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-full px-6 py-2 text-white border border-white border-opacity-20">
                <span className="font-semibold">23 Chapters</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="relative -mt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6 text-center transform hover:scale-105 transition-all duration-300">
              <div className="text-indigo-600 flex justify-center mb-2">
                {stat.icon}
              </div>
              <div className={`text-3xl font-bold text-gray-900 mb-1 ${visibleStats ? 'animate-pulse' : ''}`}>
                {stat.number}
              </div>
              <div className="text-gray-600 text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-shadow duration-300">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
              <Target className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
            <p className="text-gray-600 leading-relaxed">
              To democratize legal knowledge by making the Indian Penal Code accessible, understandable, and searchable for legal professionals, students, and citizens across India.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-shadow duration-300">
            <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-6">
              <Eye className="w-8 h-8 text-indigo-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
            <p className="text-gray-600 leading-relaxed">
              To become India's most trusted and comprehensive digital platform for criminal law research, education, and reference, bridging the gap between complex legal text and practical understanding.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-shadow duration-300">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
              <Heart className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Values</h3>
            <p className="text-gray-600 leading-relaxed">
              Accuracy, accessibility, and transparency in legal information. We believe that understanding the law is a fundamental right that should be available to everyone.
            </p>
          </div>
        </div>

        {/* Features Section */}
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            Why Choose BharatLaws?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {keyFeatures.map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6 text-white group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive IPC Chapters Explorer */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Explore IPC Chapters
            </h2>
            <p className="text-gray-600 mb-6">
              Interactive overview of the Indian Penal Code structure
            </p>
            
            <div className="max-w-md mx-auto mb-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search chapters..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredChapters.map((chapter) => (
              <div
                key={chapter.id}
                className="border rounded-xl p-6 hover:shadow-lg transition-all duration-300 cursor-pointer group"
                onClick={() => setSelectedChapter(selectedChapter === chapter.id ? null : chapter.id)}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-4 h-4 rounded-full ${chapter.color}`}></div>
                  <ChevronRight className={`w-5 h-5 text-gray-400 transform transition-transform duration-200 ${selectedChapter === chapter.id ? 'rotate-90' : ''}`} />
                </div>
                
                <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {chapter.title}
                </h3>
                
                <p className="text-sm text-gray-600 mb-3">
                  {chapter.description}
                </p>
                
                <div className="text-xs text-gray-500 bg-gray-50 rounded-full px-3 py-1 inline-block">
                  {chapter.sections}
                </div>

                {selectedChapter === chapter.id && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <p className="text-sm text-gray-700">
                      {chapter.details}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {filteredChapters.length === 0 && (
            <div className="text-center py-12">
              <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No chapters found matching your search.</p>
            </div>
          )}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-12 text-white">
            <h2 className="text-3xl font-bold mb-4">
              Ready to Explore the Indian Penal Code?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Join thousands of legal professionals, students, and citizens who trust BharatLaws for accurate and comprehensive legal information.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 transition-colors duration-200">
                Start Exploring
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors duration-200">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
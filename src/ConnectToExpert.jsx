import React, { useState } from 'react';
import { User, Star, MapPin, Phone, Mail, Calendar, Award, BookOpen, MessageCircle, ChevronRight } from 'lucide-react';

const ConnectToExpert = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = ['All', 'Criminal Law', 'Corporate Law', 'Family Law', 'Property Law', 'Tax Law', 'Immigration Law'];

  const experts = [
    {
      id: 1,
      name: 'Dr. Rajesh Kumar',
      specialization: 'Criminal Law',
      experience: '15 years',
      rating: 4.9,
      reviews: 127,
      location: 'Delhi High Court',
      phone: '+91 98765 43210',
      email: 'rajesh.kumar@bharatlaw.com',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face',
      description: 'Specialized in criminal defense with expertise in white-collar crimes and corporate fraud cases.',
      achievements: ['Supreme Court Advocate', 'Criminal Law Expert', 'Published Author'],
      cases: 450,
      successRate: '94%',
      consultationFee: '₹2,500'
    },
    {
      id: 2,
      name: 'Adv. Priya Sharma',
      specialization: 'Corporate Law',
      experience: '12 years',
      rating: 4.8,
      reviews: 89,
      location: 'Mumbai',
      phone: '+91 87654 32109',
      email: 'priya.sharma@bharatlaw.com',
      image: 'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=150&h=150&fit=crop&crop=face',
      description: 'Expert in mergers & acquisitions, corporate governance, and regulatory compliance.',
      achievements: ['Corporate Law Specialist', 'M&A Expert', 'Compliance Advisor'],
      cases: 320,
      successRate: '96%',
      consultationFee: '₹3,000'
    },
    {
      id: 3,
      name: 'Adv. Suresh Patel',
      specialization: 'Family Law',
      experience: '18 years',
      rating: 4.7,
      reviews: 156,
      location: 'Ahmedabad',
      phone: '+91 76543 21098',
      email: 'suresh.patel@bharatlaw.com',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      description: 'Compassionate approach to family disputes, divorce proceedings, and child custody matters.',
      achievements: ['Family Court Expert', 'Mediation Specialist', 'Child Rights Advocate'],
      cases: 520,
      successRate: '91%',
      consultationFee: '₹2,000'
    },
    {
      id: 4,
      name: 'Dr. Meera Iyer',
      specialization: 'Property Law',
      experience: '14 years',
      rating: 4.9,
      reviews: 98,
      location: 'Bangalore',
      phone: '+91 65432 10987',
      email: 'meera.iyer@bharatlaw.com',
      image: 'https://images.unsplash.com/photo-1580894894513-541e068a3e2b?w=150&h=150&fit=crop&crop=face',
      description: 'Specialized in real estate transactions, property disputes, and land acquisition matters.',
      achievements: ['Property Law Expert', 'Real Estate Advisor', 'RERA Specialist'],
      cases: 380,
      successRate: '93%',
      consultationFee: '₹2,800'
    },
    {
      id: 5,
      name: 'Adv. Vikram Singh',
      specialization: 'Tax Law',
      experience: '16 years',
      rating: 4.8,
      reviews: 143,
      location: 'Chennai',
      phone: '+91 54321 09876',
      email: 'vikram.singh@bharatlaw.com',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      description: 'Expert in GST, income tax litigation, and corporate tax planning strategies.',
      achievements: ['Tax Court Specialist', 'GST Expert', 'Financial Advisor'],
      cases: 290,
      successRate: '95%',
      consultationFee: '₹3,500'
    },
    {
      id: 6,
      name: 'Adv. Neha Gupta',
      specialization: 'Immigration Law',
      experience: '10 years',
      rating: 4.6,
      reviews: 74,
      location: 'Pune',
      phone: '+91 43210 98765',
      email: 'neha.gupta@bharatlaw.com',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face',
      description: 'Specialized in visa applications, citizenship matters, and immigration compliance.',
      achievements: ['Immigration Specialist', 'Visa Expert', 'International Law Advisor'],
      cases: 210,
      successRate: '89%',
      consultationFee: '₹2,200'
    }
  ];

  const filteredExperts = experts.filter(expert => {
    const matchesCategory = selectedCategory === 'All' || expert.specialization === selectedCategory;
    const matchesSearch = expert.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         expert.specialization.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         expert.location.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const ExpertCard = ({ expert }) => (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 overflow-hidden group">
      <div className="relative">
        <div className="h-2 bg-gradient-to-r from-blue-600 to-purple-600"></div>
        <div className="p-6">
          <div className="flex items-start space-x-4">
            <div className="relative">
              <img
                src={expert.image}
                alt={expert.name}
                className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-lg"
              />
              <div className="absolute -bottom-1 -right-1 bg-green-500 w-6 h-6 rounded-full border-2 border-white flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              </div>
            </div>
            
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                  {expert.name}
                </h3>
                <div className="flex items-center space-x-1 bg-yellow-50 px-2 py-1 rounded-full">
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  <span className="text-sm font-semibold text-yellow-700">{expert.rating}</span>
                  <span className="text-xs text-gray-500">({expert.reviews})</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-2 mt-2">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                  {expert.specialization}
                </span>
                <span className="text-gray-500 text-sm">{expert.experience} experience</span>
              </div>
              
              <div className="flex items-center space-x-1 mt-2 text-gray-600">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">{expert.location}</span>
              </div>
            </div>
          </div>
          
          <p className="text-gray-600 mt-4 text-sm leading-relaxed">
            {expert.description}
          </p>
          
          <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-gray-100">
            <div className="text-center">
              <div className="text-lg font-bold text-blue-600">{expert.cases}</div>
              <div className="text-xs text-gray-500">Cases Handled</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-green-600">{expert.successRate}</div>
              <div className="text-xs text-gray-500">Success Rate</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-purple-600">{expert.consultationFee}</div>
              <div className="text-xs text-gray-500">Consultation</div>
            </div>
          </div>
          
          <div className="mt-4">
            <div className="flex flex-wrap gap-2">
              {expert.achievements.map((achievement, index) => (
                <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs flex items-center">
                  <Award className="w-3 h-3 mr-1" />
                  {achievement}
                </span>
              ))}
            </div>
          </div>
          
          <div className="flex space-x-2 mt-6">
            <button className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 flex items-center justify-center space-x-2 group">
              <Calendar className="w-4 h-4" />
              <span>Book Consultation</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center">
              <MessageCircle className="w-4 h-4" />
            </button>
          </div>
          
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <div className="flex items-center space-x-1">
                <Phone className="w-3 h-3" />
                <span>{expert.phone}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Mail className="w-3 h-3" />
                <span>{expert.email}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Connect with Legal Experts
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Find and connect with India's top legal professionals. Get expert advice and representation for all your legal needs.
            </p>
          </div>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-lg p-6 -mt-8 relative z-10">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="flex-1">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search by name, specialization, or location..."
                  className="w-full pl-4 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <User className="absolute right-3 top-3 w-5 h-5 text-gray-400" />
              </div>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    selectedCategory === category
                      ? 'bg-blue-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Results Counter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <div className="flex items-center justify-between">
          <p className="text-gray-600">
            Showing <span className="font-semibold">{filteredExperts.length}</span> expert{filteredExperts.length !== 1 ? 's' : ''}
          </p>
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <BookOpen className="w-4 h-4" />
            <span>Verified Legal Professionals</span>
          </div>
        </div>
      </div>

      {/* Experts Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {filteredExperts.map((expert) => (
            <ExpertCard key={expert.id} expert={expert} />
          ))}
        </div>
        
        {filteredExperts.length === 0 && (
          <div className="text-center py-16">
            <div className="max-w-md mx-auto">
              <User className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-medium text-gray-900 mb-2">No experts found</h3>
              <p className="text-gray-500">
                Try adjusting your search criteria or filters to find the right legal expert for your needs.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Call to Action */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-4">Need Immediate Legal Assistance?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Our legal experts are available 24/7 for urgent consultations and emergency legal support.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
              Emergency Consultation
            </button>
            <button className="border border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
              Schedule Callback
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConnectToExpert;
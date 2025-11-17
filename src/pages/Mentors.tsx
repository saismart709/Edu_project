import React, { useState } from 'react';
import { Search, Filter, Star, MapPin, Briefcase, MessageCircle, Video, Users, Clock, Award } from 'lucide-react';

interface Mentor {
  id: string;
  name: string;
  title: string;
  company: string;
  location: string;
  expertise: string[];
  rating: number;
  reviewCount: number;
  experience: string;
  bio: string;
  languages: string[];
  availability: 'Available' | 'Busy' | 'Offline';
  pricePerHour?: number;
  imageUrl: string;
  successStories: number;
  responseTime: string;
  sessionTypes: string[];
}

const Mentors: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedExpertise, setSelectedExpertise] = useState('All');
  const [showFilters, setShowFilters] = useState(false);

  const expertiseAreas = ['All', 'Data Science', 'Software Development', 'Cybersecurity', 'Game Development', 'UI/UX Design', 'Business'];

  const mentors: Mentor[] = [
    // Existing mentors...
    {
      id: '1',
      name: 'Dr. Priya Sharma',
      title: 'Senior Data Scientist',
      company: 'Microsoft India',
      location: 'Bangalore, India',
      expertise: ['Data Science', 'Machine Learning', 'Python'],
      rating: 4.9,
      reviewCount: 156,
      experience: '8+ years',
      bio: 'Experienced data scientist with expertise in machine learning and AI. Passionate about mentoring students from rural backgrounds.',
      languages: ['English', 'Hindi', 'Telugu'],
      availability: 'Available',
      pricePerHour: 2000,
      imageUrl: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      successStories: 42,
      responseTime: '< 4 hours',
      sessionTypes: ['One-on-One', 'Career Guidance', 'Technical Review']
    },
    {
      id: '2',
      name: 'Rahul Kumar',
      title: 'Full Stack Developer',
      company: 'Flipkart',
      location: 'Hyderabad, India',
      expertise: ['Software Development', 'React', 'Node.js'],
      rating: 4.8,
      reviewCount: 89,
      experience: '6+ years',
      bio: 'Full stack developer with a passion for teaching. From a small town in Rajasthan, now helping others achieve their tech dreams.',
      languages: ['English', 'Hindi'],
      availability: 'Available',
      pricePerHour: 1500,
      imageUrl: 'https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      successStories: 35,
      responseTime: '< 2 hours',
      sessionTypes: ['Code Review', 'Project Guidance', 'Interview Prep']
    },
    {
      id: '3',
      name: 'Anjali Patel',
      title: 'Cybersecurity Expert',
      company: 'TCS',
      location: 'Pune, India',
      expertise: ['Cybersecurity', 'Ethical Hacking', 'Network Security'],
      rating: 4.7,
      reviewCount: 73,
      experience: '10+ years',
      bio: 'Cybersecurity professional dedicated to creating a safer digital world. Specialized in mentoring students interested in information security.',
      languages: ['English', 'Hindi', 'Gujarati'],
      availability: 'Busy',
      pricePerHour: 2500,
      imageUrl: 'https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      successStories: 28,
      responseTime: '< 6 hours',
      sessionTypes: ['Security Audit', 'Career Path', 'Certification Guidance']
    },
    {
      id: '4',
      name: 'Vikram Singh',
      title: 'Game Developer',
      company: 'Ubisoft',
      location: 'Mumbai, India',
      expertise: ['Game Development', 'Unity', 'C#'],
      rating: 4.6,
      reviewCount: 45,
      experience: '5+ years',
      bio: 'Game developer with experience in mobile and console games. Loves to inspire creativity and technical skills in aspiring game developers.',
      languages: ['English', 'Hindi'],
      availability: 'Available',
      pricePerHour: 1800,
      imageUrl: 'https://images.pexels.com/photos/1300402/pexels-photo-1300402.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      successStories: 19,
      responseTime: '< 8 hours',
      sessionTypes: ['Portfolio Review', 'Game Design', 'Unity Tutorials']
    },
    // UI/UX Design Mentors
    {
      id: '5',
      name: 'Neha Desai',
      title: 'Senior UI/UX Designer',
      company: 'Adobe',
      location: 'Bangalore, India',
      expertise: ['UI/UX Design', 'Figma', 'User Research', 'Design Systems'],
      rating: 4.9,
      reviewCount: 92,
      experience: '7+ years',
      bio: 'Award-winning designer with expertise in creating intuitive user experiences. Passionate about mentoring designers from diverse backgrounds.',
      languages: ['English', 'Hindi', 'Marathi'],
      availability: 'Available',
      pricePerHour: 2200,
      imageUrl: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      successStories: 37,
      responseTime: '< 3 hours',
      sessionTypes: ['Portfolio Review', 'Design Critique', 'Career Transition']
    },
    {
      id: '6',
      name: 'Arjun Mehta',
      title: 'Product Design Lead',
      company: 'Google',
      location: 'Hyderabad, India',
      expertise: ['UI/UX Design', 'Product Strategy', 'Design Thinking', 'User Testing'],
      rating: 4.8,
      reviewCount: 78,
      experience: '9+ years',
      bio: 'Product design leader with experience at top tech companies. Specializes in helping designers transition to product roles.',
      languages: ['English', 'Hindi', 'Telugu'],
      availability: 'Available',
      pricePerHour: 2600,
      imageUrl: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      successStories: 45,
      responseTime: '< 5 hours',
      sessionTypes: ['Product Strategy', 'Design Leadership', 'Interview Prep']
    },
    {
      id: '7',
      name: 'Priya Reddy',
      title: 'UX Researcher',
      company: 'Amazon',
      location: 'Chennai, India',
      expertise: ['UI/UX Design', 'User Research', 'Usability Testing', 'Data Analysis'],
      rating: 4.7,
      reviewCount: 64,
      experience: '6+ years',
      bio: 'UX researcher specializing in e-commerce experiences. Passionate about teaching research methods and helping designers validate their ideas.',
      languages: ['English', 'Hindi', 'Tamil'],
      availability: 'Busy',
      pricePerHour: 1900,
      imageUrl: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      successStories: 29,
      responseTime: '< 4 hours',
      sessionTypes: ['Research Methods', 'Study Design', 'Data Synthesis']
    },
    // Business Mentors
    {
      id: '8',
      name: 'Rajesh Kapoor',
      title: 'Business Strategy Consultant',
      company: 'McKinsey & Company',
      location: 'Delhi, India',
      expertise: ['Business', 'Strategy', 'Management Consulting', 'Market Analysis'],
      rating: 4.9,
      reviewCount: 112,
      experience: '12+ years',
      bio: 'Experienced business strategist helping startups and established companies grow. Specializes in market entry strategies and business transformation.',
      languages: ['English', 'Hindi', 'Punjabi'],
      availability: 'Available',
      pricePerHour: 3500,
      imageUrl: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      successStories: 63,
      responseTime: '< 3 hours',
      sessionTypes: ['Business Planning', 'Strategy Sessions', 'Market Research']
    },
    {
      id: '9',
      name: 'Meera Joshi',
      title: 'Marketing Director',
      company: 'Procter & Gamble',
      location: 'Mumbai, India',
      expertise: ['Business', 'Marketing', 'Brand Management', 'Digital Strategy'],
      rating: 4.8,
      reviewCount: 87,
      experience: '10+ years',
      bio: 'Marketing leader with expertise in building brands and driving growth. Passionate about mentoring the next generation of marketing professionals.',
      languages: ['English', 'Hindi', 'Marathi'],
      availability: 'Available',
      pricePerHour: 2800,
      imageUrl: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      successStories: 48,
      responseTime: '< 4 hours',
      sessionTypes: ['Brand Strategy', 'Marketing Planning', 'Career Coaching']
    },
    {
      id: '10',
      name: 'Amit Verma',
      title: 'Financial Advisor',
      company: 'EY',
      location: 'Bangalore, India',
      expertise: ['Business', 'Finance', 'Investment', 'Financial Planning'],
      rating: 4.7,
      reviewCount: 75,
      experience: '8+ years',
      bio: 'Certified financial planner with expertise in investment strategies and financial management. Dedicated to helping professionals achieve financial independence.',
      languages: ['English', 'Hindi', 'Kannada'],
      availability: 'Busy',
      pricePerHour: 2500,
      imageUrl: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      successStories: 39,
      responseTime: '< 6 hours',
      sessionTypes: ['Financial Planning', 'Investment Advice', 'Wealth Management']
    },
    {
      id: '11',
      name: 'Sanjana Iyer',
      title: 'Entrepreneurship Coach',
      company: 'Startup India',
      location: 'Hyderabad, India',
      expertise: ['Business', 'Entrepreneurship', 'Startups', 'Funding'],
      rating: 4.9,
      reviewCount: 94,
      experience: '9+ years',
      bio: 'Serial entrepreneur turned coach. Has helped launch 50+ startups and raised over $20M in funding. Passionate about supporting aspiring entrepreneurs.',
      languages: ['English', 'Hindi', 'Telugu'],
      availability: 'Available',
      pricePerHour: 3000,
      imageUrl: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      successStories: 52,
      responseTime: '< 2 hours',
      sessionTypes: ['Startup Guidance', 'Pitch Coaching', 'Business Model Validation']
    },
    {
      id: '12',
      name: 'Vikram Malhotra',
      title: 'Operations Management Expert',
      company: 'Tata Group',
      location: 'Pune, India',
      expertise: ['Business', 'Operations', 'Supply Chain', 'Process Optimization'],
      rating: 4.6,
      reviewCount: 68,
      experience: '11+ years',
      bio: 'Operations specialist with expertise in streamlining processes and improving efficiency. Has led transformation projects for major corporations.',
      languages: ['English', 'Hindi', 'Marathi'],
      availability: 'Available',
      pricePerHour: 2700,
      imageUrl: 'https://images.pexels.com/photos/1300402/pexels-photo-1300402.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      successStories: 41,
      responseTime: '< 5 hours',
      sessionTypes: ['Process Improvement', 'Operations Strategy', 'Efficiency Consulting']
    }
  ];

  const filteredMentors = mentors.filter(mentor => {
    const matchesSearch = mentor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         mentor.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         mentor.expertise.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesExpertise = selectedExpertise === 'All' || mentor.expertise.includes(selectedExpertise);
    return matchesSearch && matchesExpertise;
  });

  // Calculate stats
  const availableMentors = filteredMentors.length;
  const onlineMentors = filteredMentors.filter(m => m.availability === 'Available').length;
  const averageRating = filteredMentors.length > 0 
    ? (filteredMentors.reduce((sum, mentor) => sum + mentor.rating, 0) / filteredMentors.length).toFixed(1)
    : '0.0';
  const totalSuccessStories = filteredMentors.reduce((sum, mentor) => sum + mentor.successStories, 0);

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case 'Available': return 'bg-green-100 text-green-700';
      case 'Busy': return 'bg-yellow-100 text-yellow-700';
      case 'Offline': return 'bg-gray-100 text-gray-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Find a Mentor</h1>
        <p className="text-gray-600">
          Connect with experienced professionals who can guide your career journey
        </p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search mentors by name, skills, or company..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 md:hidden"
          >
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </button>
        </div>

        <div className={`${showFilters ? 'block' : 'hidden md:block'}`}>
          <div className="flex flex-wrap gap-2">
            {expertiseAreas.map(area => (
              <button
                key={area}
                onClick={() => setSelectedExpertise(area)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedExpertise === area
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {area}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-lg shadow-md p-4 text-center">
          <div className="text-2xl font-bold text-blue-600">{availableMentors}</div>
          <div className="text-sm text-gray-600">Available Mentors</div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4 text-center">
          <div className="text-2xl font-bold text-green-600">{onlineMentors}</div>
          <div className="text-sm text-gray-600">Online Now</div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4 text-center">
          <div className="text-2xl font-bold text-purple-600">{averageRating}</div>
          <div className="text-sm text-gray-600">Average Rating</div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4 text-center">
          <div className="text-2xl font-bold text-orange-600">{totalSuccessStories}+</div>
          <div className="text-sm text-gray-600">Success Stories</div>
        </div>
      </div>

      {/* Mentor Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMentors.map(mentor => (
          <div key={mentor.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <div className="p-6">
              {/* Mentor Header */}
              <div className="flex items-start space-x-4 mb-4">
                <img
                  src={mentor.imageUrl}
                  alt={mentor.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="font-bold text-gray-900">{mentor.name}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getAvailabilityColor(mentor.availability)}`}>
                      {mentor.availability}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-1">{mentor.title}</p>
                  <p className="text-sm text-gray-500">{mentor.company}</p>
                </div>
              </div>

              {/* Rating and Experience */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <Star className="h-4 w-4 text-yellow-500 mr-1" />
                  <span className="text-sm font-medium">{mentor.rating}</span>
                  <span className="text-sm text-gray-500 ml-1">({mentor.reviewCount} reviews)</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Briefcase className="h-4 w-4 mr-1" />
                  {mentor.experience}
                </div>
              </div>

              {/* Bio */}
              <p className="text-sm text-gray-600 mb-4 line-clamp-2">{mentor.bio}</p>

              {/* Expertise */}
              <div className="mb-4">
                <div className="flex flex-wrap gap-1">
                  {mentor.expertise.slice(0, 3).map(skill => (
                    <span
                      key={skill}
                      className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded"
                    >
                      {skill}
                    </span>
                  ))}
                  {mentor.expertise.length > 3 && (
                    <span className="text-xs text-gray-500">
                      +{mentor.expertise.length - 3} more
                    </span>
                  )}
                </div>
              </div>

              {/* Additional Info */}
              <div className="space-y-2 mb-4 text-sm text-gray-600">
                <div className="flex items-center">
                  <MapPin className="h-4 w-4 mr-2" />
                  {mentor.location}
                </div>
                <div className="flex items-center">
                  <Users className="h-4 w-4 mr-2" />
                  {mentor.languages.join(', ')}
                </div>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-2" />
                  Response: {mentor.responseTime}
                </div>
                <div className="flex items-center">
                  <Award className="h-4 w-4 mr-2" />
                  {mentor.successStories} success stories
                </div>
              </div>

              {/* Session Types */}
              <div className="mb-4">
                <p className="text-sm font-medium text-gray-700 mb-1">Session Types:</p>
                <div className="flex flex-wrap gap-1">
                  {mentor.sessionTypes.slice(0, 2).map(type => (
                    <span
                      key={type}
                      className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded"
                    >
                      {type}
                    </span>
                  ))}
                  {mentor.sessionTypes.length > 2 && (
                    <span className="text-xs text-gray-500">
                      +{mentor.sessionTypes.length - 2} more
                    </span>
                  )}
                </div>
              </div>

              {/* Price and Actions */}
              <div className="border-t pt-4">
                {mentor.pricePerHour && (
                  <div className="text-center mb-3">
                    <span className="text-lg font-bold text-gray-900">₹{mentor.pricePerHour}</span>
                    <span className="text-sm text-gray-500">/hour</span>
                  </div>
                )}
                
                <div className="flex gap-2">
                  <button
                    disabled={mentor.availability !== 'Available'}
                    className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                      mentor.availability === 'Available'
                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                        : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    <MessageCircle className="h-4 w-4 inline mr-1" />
                    Chat
                  </button>
                  <button
                    disabled={mentor.availability !== 'Available'}
                    className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                      mentor.availability === 'Available'
                        ? 'border border-blue-600 text-blue-600 hover:bg-blue-50'
                        : 'border border-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    <Video className="h-4 w-4 inline mr-1" />
                    Video Call
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredMentors.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <Users className="h-16 w-16 mx-auto" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No mentors found</h3>
          <p className="text-gray-600">
            Try adjusting your search terms or filters to find relevant mentors.
          </p>
        </div>
      )}

      {/* Call to Action */}
      <div className="mt-12 bg-blue-50 rounded-lg p-8 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Want to become a mentor?</h2>
        <p className="text-gray-600 mb-6">
          Share your knowledge and help the next generation of professionals from rural areas achieve their dreams.
        </p>
        <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
          Apply to be a Mentor
        </button>
      </div>
    </div>
  );
};

export default Mentors;
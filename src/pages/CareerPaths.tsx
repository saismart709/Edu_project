import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, TrendingUp, DollarSign, MapPin, ArrowRight } from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { useUser } from '../context/UserContext';

const CareerPaths: React.FC = () => {
  const { careers } = useCareer();
  const { user } = useUser();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showFilters, setShowFilters] = useState(false);

  const categories = ['All', 'Technology', 'Healthcare', 'Business', 'Creative', 'Engineering'];

  // Mock career data for different categories
  const mockCareers = {
    Healthcare: [
      {
        id: 'healthcare-1',
        title: 'Registered Nurse',
        description: 'Provide patient care, educate patients and the public about health conditions.',
        category: 'Healthcare',
        averageSalary: '$75,000 per year',
        growthRate: '7% (Faster than average)',
        workEnvironment: 'Hospitals, Clinics, Home Healthcare',
        requiredSkills: ['Patient Care', 'Communication', 'Empathy', 'Critical Thinking']
      },
      {
        id: 'healthcare-2',
        title: 'Physical Therapist',
        description: 'Help injured people improve movement and manage pain through rehabilitation.',
        category: 'Healthcare',
        averageSalary: '$91,000 per year',
        growthRate: '18% (Much faster than average)',
        workEnvironment: 'Hospitals, Private Practices',
        requiredSkills: ['Physical Assessment', 'Rehabilitation', 'Anatomy Knowledge']
      },
      {
        id: 'healthcare-3',
        title: 'Medical Laboratory Technician',
        description: 'Perform tests to analyze body fluids and tissues for disease diagnosis.',
        category: 'Healthcare',
        averageSalary: '$57,800 per year',
        growthRate: '7% (Faster than average)',
        workEnvironment: 'Hospitals, Diagnostic Labs',
        requiredSkills: ['Lab Techniques', 'Attention to Detail', 'Analytical Skills']
      }
    ],
    Business: [
      {
        id: 'business-1',
        title: 'Financial Analyst',
        description: 'Assess financial data and trends to help businesses make investment decisions.',
        category: 'Business',
        averageSalary: '$85,000 per year',
        growthRate: '5% (As fast as average)',
        workEnvironment: 'Corporate offices, Financial institutions',
        requiredSkills: ['Financial Modeling', 'Data Analysis', 'Excel', 'Reporting']
      },
      {
        id: 'business-2',
        title: 'Marketing Manager',
        description: 'Plan and execute marketing campaigns to promote products and services.',
        category: 'Business',
        averageSalary: '$135,000 per year',
        growthRate: '10% (Faster than average)',
        workEnvironment: 'Corporate offices, Advertising agencies',
        requiredSkills: ['Digital Marketing', 'Market Research', 'Strategy', 'Communication']
      },
      {
        id: 'business-3',
        title: 'Human Resources Specialist',
        description: 'Recruit, screen, interview, and place workers. Handle employee relations.',
        category: 'Business',
        averageSalary: '$62,000 per year',
        growthRate: '8% (Faster than average)',
        workEnvironment: 'Corporate offices, Staffing agencies',
        requiredSkills: ['Recruitment', 'Interviewing', 'Employee Relations', 'HR Policies']
      }
    ],
    Creative: [
      {
        id: 'creative-1',
        title: 'Graphic Designer',
        description: 'Create visual concepts to communicate ideas that inspire and inform consumers.',
        category: 'Creative',
        averageSalary: '$55,000 per year',
        growthRate: '3% (Slower than average)',
        workEnvironment: 'Design studios, Advertising agencies, Freelance',
        requiredSkills: ['Adobe Creative Suite', 'Typography', 'Layout', 'Branding']
      },
      {
        id: 'creative-2',
        title: 'Video Editor',
        description: 'Edit video footage to create compelling stories for various media.',
        category: 'Creative',
        averageSalary: '$63,000 per year',
        growthRate: '12% (Much faster than average)',
        workEnvironment: 'Film studios, TV stations, Freelance',
        requiredSkills: ['Video Editing', 'Color Correction', 'Sound Design', 'Storytelling']
      },
      {
        id: 'creative-3',
        title: 'Content Writer',
        description: 'Write content for websites, blogs, articles, and social media platforms.',
        category: 'Creative',
        averageSalary: '$50,000 per year',
        growthRate: '8% (Faster than average)',
        workEnvironment: 'Marketing agencies, Corporate offices, Freelance',
        requiredSkills: ['Writing', 'Research', 'SEO', 'Editing']
      }
    ],
    Engineering: [
      {
        id: 'engineering-1',
        title: 'Civil Engineer',
        description: 'Design and supervise construction projects such as roads, bridges, and buildings.',
        category: 'Engineering',
        averageSalary: '$88,000 per year',
        growthRate: '2% (Slower than average)',
        workEnvironment: 'Construction sites, Government agencies, Engineering firms',
        requiredSkills: ['Structural Design', 'Project Management', 'AutoCAD', 'Construction Methods']
      },
      {
        id: 'engineering-2',
        title: 'Mechanical Engineer',
        description: 'Design and develop mechanical systems and devices.',
        category: 'Engineering',
        averageSalary: '$90,000 per year',
        growthRate: '4% (As fast as average)',
        workEnvironment: 'Manufacturing plants, Engineering firms',
        requiredSkills: ['CAD', 'Thermodynamics', 'Mechanical Design', 'Prototyping']
      },
      {
        id: 'engineering-3',
        title: 'Electrical Engineer',
        description: 'Design and develop electrical systems and equipment.',
        category: 'Engineering',
        averageSalary: '$100,000 per year',
        growthRate: '7% (Faster than average)',
        workEnvironment: 'Power plants, Manufacturing facilities, Engineering firms',
        requiredSkills: ['Circuit Design', 'Power Systems', 'Electronics', 'Troubleshooting']
      }
    ]
  };

  // Combine real and mock data based on selected category
  const allCareers = [
    ...careers,
    ...(selectedCategory === 'Healthcare' ? mockCareers.Healthcare : []),
    ...(selectedCategory === 'Business' ? mockCareers.Business : []),
    ...(selectedCategory === 'Creative' ? mockCareers.Creative : []),
    ...(selectedCategory === 'Engineering' ? mockCareers.Engineering : [])
  ];

  const filteredCareers = allCareers.filter(career => {
    const matchesSearch = career.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         career.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || career.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const recommendedCareers = user?.assessmentScore?.recommendedCareers || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Career Paths</h1>
        <p className="text-gray-600">
          Explore different career options and find the path that's right for you
        </p>
      </div>

      {/* Recommended Careers */}
      {recommendedCareers.length > 0 && (
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
            <TrendingUp className="h-6 w-6 mr-2 text-blue-600" />
            Recommended for You
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {allCareers.filter(career => recommendedCareers.includes(career.id)).map(career => (
              <div key={career.id} className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 border-2 border-blue-200">
                <div className="flex items-center justify-between mb-4">
                  <span className="bg-blue-600 text-white text-xs font-medium px-2 py-1 rounded-full">
                    Recommended
                  </span>
                  <span className="text-blue-600 font-medium text-sm">{career.category}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{career.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{career.description}</p>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-700">
                    <DollarSign className="h-4 w-4 mr-2 text-green-600" />
                    {career.averageSalary}
                  </div>
                  <div className="flex items-center text-sm text-gray-700">
                    <TrendingUp className="h-4 w-4 mr-2 text-blue-600" />
                    {career.growthRate}
                  </div>
                </div>

                <Link
                  to={`/roadmap/${career.id}`}
                  className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium text-sm"
                >
                  View Career Roadmap
                  <ArrowRight className="h-4 w-4 ml-1" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search careers..."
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

        {/* Category Filters */}
        <div className={`mt-4 ${showFilters ? 'block' : 'hidden md:block'}`}>
          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Career Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCareers.map(career => (
          <div key={career.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="bg-gray-100 text-gray-700 text-xs font-medium px-2 py-1 rounded-full">
                  {career.category}
                </span>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-2">{career.title}</h3>
              <p className="text-gray-600 text-sm mb-4 line-clamp-3">{career.description}</p>
              
              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm text-gray-700">
                  <DollarSign className="h-4 w-4 mr-2 text-green-600" />
                  <span className="font-medium">Salary:</span>
                  <span className="ml-1">{career.averageSalary}</span>
                </div>
                <div className="flex items-center text-sm text-gray-700">
                  <TrendingUp className="h-4 w-4 mr-2 text-blue-600" />
                  <span className="font-medium">Growth:</span>
                  <span className="ml-1">{career.growthRate}</span>
                </div>
                <div className="flex items-center text-sm text-gray-700">
                  <MapPin className="h-4 w-4 mr-2 text-purple-600" />
                  <span className="font-medium">Environment:</span>
                  <span className="ml-1">{career.workEnvironment}</span>
                </div>
              </div>

              {/* Skills Preview */}
              <div className="mb-4">
                <p className="text-sm font-medium text-gray-700 mb-2">Key Skills:</p>
                <div className="flex flex-wrap gap-1">
                  {career.requiredSkills.slice(0, 3).map(skill => (
                    <span
                      key={skill}
                      className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded"
                    >
                      {skill}
                    </span>
                  ))}
                  {career.requiredSkills.length > 3 && (
                    <span className="text-xs text-gray-500">
                      +{career.requiredSkills.length - 3} more
                    </span>
                  )}
                </div>
              </div>

              <Link
                to={`/roadmap/${career.id}`}
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-center block"
              >
                View Career Roadmap
              </Link>
            </div>
          </div>
        ))}
      </div>

      {filteredCareers.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <Search className="h-16 w-16 mx-auto" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No careers found</h3>
          <p className="text-gray-600">
            Try adjusting your search terms or filters to find relevant career paths.
          </p>
        </div>
      )}
    </div>
  );
};

export default CareerPaths;
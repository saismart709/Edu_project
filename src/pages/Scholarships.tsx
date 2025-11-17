import React, { useState } from 'react';
import { Search, Filter, Award, Calendar, DollarSign, ExternalLink, FileText, Users } from 'lucide-react';
import { useCareer } from '../context/CareerContext';

const Scholarships: React.FC = () => {
  const { scholarships } = useCareer();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showFilters, setShowFilters] = useState(false);

  const categories = ['All', 'Government', 'Private', 'Research', 'Merit-based', 'Need-based'];

  // Mock scholarships data
  const mockScholarships = [
    {
      id: 'scholarship-1',
      title: 'National Scholarship for Higher Education',
      provider: 'Ministry of Education, Government of India',
      category: 'Government',
      amount: '₹50,000 per year',
      description: 'Financial assistance for students from economically weaker sections pursuing higher education in recognized institutions.',
      deadline: '2024-07-31',
      eligibility: [
        'Family income less than ₹2.5 Lakh per annum',
        'Enrolled in a recognized college/university',
        'Minimum 60% marks in previous qualification'
      ],
      requirements: ['Income certificate', 'Academic transcripts', 'Admission proof', 'Bank account details'],
      applicationUrl: 'https://scholarships.gov.in'
    },
    {
      id: 'scholarship-2',
      title: 'Tech Mahindra Foundation Scholarship',
      provider: 'Tech Mahindra Foundation',
      category: 'Private',
      amount: '₹75,000 one-time grant',
      description: 'Scholarship for students pursuing degrees in Computer Science, IT, and related fields from rural backgrounds.',
      deadline: '2024-08-15',
      eligibility: [
        'Pursuing B.Tech/B.E in CS/IT or related field',
        'Family income less than ₹5 Lakh per annum',
        'From rural or semi-urban area'
      ],
      requirements: ['Academic transcripts', 'Income certificate', 'Essay on career goals', 'Letter of recommendation'],
      applicationUrl: 'https://techmahindrafoundation.org/scholarships'
    },
    {
      id: 'scholarship-3',
      title: 'Research Fellowship in STEM',
      provider: 'Indian Council of Scientific & Industrial Research',
      category: 'Research',
      amount: '₹31,000 per month + contingency grant',
      description: 'Fellowship for students pursuing research in Science, Technology, Engineering and Mathematics fields.',
      deadline: '2024-06-30',
      eligibility: [
        'Masters degree in relevant field with minimum 65% marks',
        'Qualified CSIR-UGC NET exam',
        'Age limit: 28 years (relaxation for reserved categories)'
      ],
      requirements: ['Research proposal', 'Academic transcripts', 'NET qualification proof', 'Recommendation letters'],
      applicationUrl: 'https://csirhrdg.res.in'
    },
    {
      id: 'scholarship-4',
      title: 'Merit Scholarship for Academic Excellence',
      provider: 'State Education Board',
      category: 'Merit-based',
      amount: '₹25,000 one-time award',
      description: 'Award for students who have demonstrated exceptional academic performance in state board examinations.',
      deadline: '2024-07-20',
      eligibility: [
        'Scored 95% or above in state board exams',
        'Enrolled in recognized higher education institution',
        'Resident of the state for minimum 5 years'
      ],
      requirements: ['Marksheets', 'Domicile certificate', 'Admission proof', 'Aadhar card'],
      applicationUrl: 'https://stateeducationboard.gov.in/scholarships'
    },
    {
      id: 'scholarship-5',
      title: 'Single Girl Child Scholarship',
      provider: 'University Grants Commission',
      category: 'Need-based',
      amount: '₹36,000 per year',
      description: 'Financial support for single girl children pursuing higher education to promote gender equality in education.',
      deadline: '2024-08-10',
      eligibility: [
        'Only girl child in the family',
        'Admitted to UG/PG program in recognized university',
        'Family income less than ₹6 Lakh per annum'
      ],
      requirements: ['Single girl child affidavit', 'Income certificate', 'Admission proof', 'Aadhar card'],
      applicationUrl: 'https://ugc.ac.in/scholarships'
    },
    {
      id: 'scholarship-6',
      title: 'Prime Minister\'s Scholarship Scheme',
      provider: 'Ministry of Defence',
      category: 'Government',
      amount: '₹2,500-₹3,000 per month',
      description: 'Scholarship for wards of armed forces personnel martyred or disabled in action.',
      deadline: '2024-09-01',
      eligibility: [
        'Ward of armed forces personnel',
        'Pursuing professional degree courses',
        'Family income less than ₹8 Lakh per annum'
      ],
      requirements: ['Service proof of parent', 'Disability/martyrdom certificate', 'Academic records', 'Bank details'],
      applicationUrl: 'https://mod.gov.in/scholarships'
    },
    {
      id: 'scholarship-7',
      title: 'IBM India Scholarship Program',
      provider: 'IBM India',
      category: 'Private',
      amount: '₹1,00,000 per year',
      description: 'Scholarship for students from underrepresented communities pursuing degrees in technology fields.',
      deadline: '2024-08-25',
      eligibility: [
        'Pursuing B.Tech/B.E in CS/IT or related field',
        'Belong to SC/ST/OBC category',
        'Family income less than ₹4 Lakh per annum'
      ],
      requirements: ['Caste certificate', 'Income proof', 'Academic transcripts', 'Personal statement'],
      applicationUrl: 'https://ibm.com/scholarships/india'
    },
    {
      id: 'scholarship-8',
      title: 'Agricultural Research Scholarship',
      provider: 'Indian Council of Agricultural Research',
      category: 'Research',
      amount: '₹25,000 per month + research grant',
      description: 'Fellowship for students pursuing research in agricultural sciences and related fields.',
      deadline: '2024-07-15',
      eligibility: [
        'Masters degree in agricultural sciences',
        'Qualified ICAR exam',
        'Age limit: 30 years'
      ],
      requirements: ['Research proposal', 'ICAR scorecard', 'Academic records', 'Recommendation letters'],
      applicationUrl: 'https://icar.org.in/fellowships'
    }
  ];

  // Combine context scholarships with mock data
  const allScholarships = [...scholarships, ...mockScholarships];

  const filteredScholarships = allScholarships.filter(scholarship => {
    const matchesSearch = scholarship.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         scholarship.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         scholarship.provider.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || scholarship.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const formatDeadline = (deadline: string) => {
    return new Date(deadline).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const isDeadlineApproaching = (deadline: string) => {
    const deadlineDate = new Date(deadline);
    const today = new Date();
    const diffInDays = Math.ceil((deadlineDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return diffInDays <= 30 && diffInDays > 0;
  };

  const isExpired = (deadline: string) => {
    const deadlineDate = new Date(deadline);
    const today = new Date();
    return deadlineDate < today;
  };

  // Calculate stats
  const availableScholarships = filteredScholarships.length;
  const governmentScholarships = filteredScholarships.filter(s => s.category === 'Government').length;
  const openApplications = filteredScholarships.filter(s => !isExpired(s.deadline)).length;
  const closingSoon = filteredScholarships.filter(s => isDeadlineApproaching(s.deadline)).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Scholarships</h1>
        <p className="text-gray-600">
          Find financial aid opportunities to support your educational journey
        </p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search scholarships..."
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

      {/* Scholarship Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-lg shadow-md p-4 text-center">
          <div className="text-2xl font-bold text-blue-600">{availableScholarships}</div>
          <div className="text-sm text-gray-600">Available Scholarships</div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4 text-center">
          <div className="text-2xl font-bold text-green-600">{governmentScholarships}</div>
          <div className="text-sm text-gray-600">Government Scholarships</div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4 text-center">
          <div className="text-2xl font-bold text-purple-600">{openApplications}</div>
          <div className="text-sm text-gray-600">Open Applications</div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4 text-center">
          <div className="text-2xl font-bold text-orange-600">{closingSoon}</div>
          <div className="text-sm text-gray-600">Closing Soon</div>
        </div>
      </div>

      {/* Scholarship Cards */}
      <div className="space-y-6">
        {filteredScholarships.map(scholarship => {
          const expired = isExpired(scholarship.deadline);
          const deadlineApproaching = isDeadlineApproaching(scholarship.deadline);

          return (
            <div key={scholarship.id} className={`bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow ${expired ? 'opacity-75' : ''}`}>
              <div className="p-6">
                {/* Scholarship Header */}
                <div className="flex flex-col md:flex-row md:items-start justify-between mb-4">
                  <div className="flex-1 mb-4 md:mb-0">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-xl font-bold text-gray-900 pr-4">{scholarship.title}</h3>
                      <div className="flex flex-col gap-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          scholarship.category === 'Government' ? 'bg-blue-100 text-blue-700' :
                          scholarship.category === 'Private' ? 'bg-purple-100 text-purple-700' :
                          scholarship.category === 'Research' ? 'bg-green-100 text-green-700' :
                          scholarship.category === 'Merit-based' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {scholarship.category}
                        </span>
                        {deadlineApproaching && !expired && (
                          <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-medium">
                            Deadline Soon
                          </span>
                        )}
                        {expired && (
                          <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-medium">
                            Expired
                          </span>
                        )}
                      </div>
                    </div>
                    <p className="text-gray-600 mb-2">{scholarship.provider}</p>
                    <p className="text-gray-700">{scholarship.description}</p>
                  </div>
                </div>

                {/* Scholarship Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <DollarSign className="h-5 w-5 text-green-600 mr-3" />
                      <div>
                        <div className="text-sm font-medium text-gray-700">Amount</div>
                        <div className="text-gray-900 font-semibold">{scholarship.amount}</div>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-5 w-5 text-blue-600 mr-3" />
                      <div>
                        <div className="text-sm font-medium text-gray-700">Application Deadline</div>
                        <div className={`font-semibold ${expired ? 'text-red-600' : deadlineApproaching ? 'text-orange-600' : 'text-gray-900'}`}>
                          {formatDeadline(scholarship.deadline)}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-start">
                      <Users className="h-5 w-5 text-purple-600 mr-3 mt-0.5" />
                      <div>
                        <div className="text-sm font-medium text-gray-700 mb-2">Eligibility</div>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {scholarship.eligibility.map((criteria, index) => (
                            <li key={index} className="flex items-start">
                              <span className="w-1 h-1 bg-gray-400 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                              {criteria}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Requirements */}
                {scholarship.requirements.length > 0 && (
                  <div className="mb-6">
                    <div className="flex items-start">
                      <FileText className="h-5 w-5 text-orange-600 mr-3 mt-0.5" />
                      <div>
                        <div className="text-sm font-medium text-gray-700 mb-2">Required Documents</div>
                        <div className="flex flex-wrap gap-2">
                          {scholarship.requirements.map((requirement, index) => (
                            <span
                              key={index}
                              className="bg-orange-100 text-orange-700 text-xs px-2 py-1 rounded"
                            >
                              {requirement}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Action Button */}
                <div className="flex justify-end">
                  <a
                    href={scholarship.applicationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center px-6 py-2 rounded-lg font-medium transition-colors ${
                      expired
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}
                    {...(expired && { onClick: (e) => e.preventDefault() })}
                  >
                    {expired ? 'Application Closed' : 'Apply Now'}
                    {!expired && <ExternalLink className="h-4 w-4 ml-2" />}
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredScholarships.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <Award className="h-16 w-16 mx-auto" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No scholarships found</h3>
          <p className="text-gray-600">
            Try adjusting your search terms or filters to find relevant scholarships.
          </p>
        </div>
      )}
    </div>
  );
};

export default Scholarships;
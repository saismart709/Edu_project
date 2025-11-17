import React, { useState } from 'react';
import { Search, Filter, Star, Clock, DollarSign, Award, ExternalLink } from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { useUser } from '../context/UserContext';

const Courses: React.FC = () => {
  const { courses } = useCareer();
  const { user, enrollInCourse } = useUser();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [showFreeOnly, setShowFreeOnly] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  // Mock courses data
  const mockCourses = {
    Intermediate: [
      {
        id: 'intermediate-1',
        title: 'React Intermediate Concepts',
        description: 'Master advanced React patterns, hooks optimization, and state management techniques.',
        provider: 'Udemy',
        free: false,
        duration: '8 hours',
        level: 'Intermediate',
        rating: 4.7,
        price: 2999,
        certificateAvailable: true,
        skills: ['React Hooks', 'Context API', 'Performance Optimization', 'Custom Hooks'],
        url: 'https://udemy.com/react-intermediate'
      },
      {
        id: 'intermediate-2',
        title: 'Advanced JavaScript Patterns',
        description: 'Learn design patterns, functional programming, and modern JS techniques for professional development.',
        provider: 'Coursera',
        free: true,
        duration: '6 weeks',
        level: 'Intermediate',
        rating: 4.5,
        price: 0,
        certificateAvailable: true,
        skills: ['Design Patterns', 'Functional Programming', 'ES6+', 'Async Patterns'],
        url: 'https://coursera.org/js-advanced'
      },
      {
        id: 'intermediate-3',
        title: 'Node.js Backend Development',
        description: 'Build scalable backend services with Express, MongoDB, and authentication systems.',
        provider: 'Pluralsight',
        free: false,
        duration: '10 hours',
        level: 'Intermediate',
        rating: 4.8,
        price: 1999,
        certificateAvailable: true,
        skills: ['Express.js', 'REST APIs', 'MongoDB', 'Authentication'],
        url: 'https://pluralsight.com/node-backend'
      }
    ],
    Advanced: [
      {
        id: 'advanced-1',
        title: 'Advanced Machine Learning Specialization',
        description: 'Master deep learning, reinforcement learning, and generative models with TensorFlow and PyTorch.',
        provider: 'Coursera',
        free: false,
        duration: '16 weeks',
        level: 'Advanced',
        rating: 4.9,
        price: 4999,
        certificateAvailable: true,
        skills: ['Deep Learning', 'Neural Networks', 'TensorFlow', 'PyTorch'],
        url: 'https://coursera.org/advanced-ml'
      },
      {
        id: 'advanced-2',
        title: 'AWS Solutions Architect Professional',
        description: 'Prepare for the AWS Solutions Architect Professional certification with advanced cloud architecture patterns.',
        provider: 'A Cloud Guru',
        free: false,
        duration: '20 hours',
        level: 'Advanced',
        rating: 4.8,
        price: 3999,
        certificateAvailable: true,
        skills: ['AWS', 'Cloud Architecture', 'DevOps', 'Security'],
        url: 'https://acloudguru.com/aws-sap'
      },
      {
        id: 'advanced-3',
        title: 'Advanced Algorithms and Data Structures',
        description: 'Solve complex problems with advanced algorithms, dynamic programming, and graph theory.',
        provider: 'Udacity',
        free: true,
        duration: '12 weeks',
        level: 'Advanced',
        rating: 4.7,
        price: 0,
        certificateAvailable: true,
        skills: ['Algorithms', 'Data Structures', 'Dynamic Programming', 'Graph Theory'],
        url: 'https://udacity.com/advanced-algos'
      },
      {
        id: 'advanced-4',
        title: 'Kubernetes Mastery',
        description: 'Master container orchestration with Kubernetes, including advanced deployment patterns and service meshes.',
        provider: 'KodeKloud',
        free: false,
        duration: '15 hours',
        level: 'Advanced',
        rating: 4.9,
        price: 3499,
        certificateAvailable: true,
        skills: ['Kubernetes', 'Docker', 'CI/CD', 'Helm'],
        url: 'https://kodekloud.com/kubernetes-mastery'
      },
      {
        id: 'advanced-5',
        title: 'Advanced React Patterns',
        description: 'Learn compound components, render props, state machines, and performance optimization techniques.',
        provider: 'Frontend Masters',
        free: false,
        duration: '6 hours',
        level: 'Advanced',
        rating: 4.8,
        price: 2999,
        certificateAvailable: true,
        skills: ['React Patterns', 'State Management', 'Performance', 'Testing'],
        url: 'https://frontendmasters.com/advanced-react'
      }
    ]
  };

  // Combine context courses with mock courses
  const allCourses = [
    ...courses,
    ...mockCourses.Intermediate,
    ...mockCourses.Advanced
  ];

  const filteredCourses = allCourses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesLevel = selectedLevel === 'All' || course.level === selectedLevel;
    const matchesFree = !showFreeOnly || course.free;
    return matchesSearch && matchesLevel && matchesFree;
  });

  const handleEnroll = (courseId: string) => {
    enrollInCourse(courseId);
    alert('Course enrolled! You will be redirected to the course platform.');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Courses</h1>
        <p className="text-gray-600">
          Upskill yourself with curated courses from top educational platforms
        </p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search courses, skills, or topics..."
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

        <div className={`space-y-4 ${showFilters ? 'block' : 'hidden md:block'}`}>
          {/* Level Filter */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">Level</label>
            <div className="flex flex-wrap gap-2">
              {levels.map(level => (
                <button
                  key={level}
                  onClick={() => setSelectedLevel(level)}
                  className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                    selectedLevel === level
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          {/* Free Only Filter */}
          <div>
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={showFreeOnly}
                onChange={(e) => setShowFreeOnly(e.target.checked)}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="ml-2 text-sm text-gray-700">Show free courses only</span>
            </label>
          </div>
        </div>
      </div>

      {/* Course Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-lg shadow-md p-4 text-center">
          <div className="text-2xl font-bold text-blue-600">{filteredCourses.length}</div>
          <div className="text-sm text-gray-600">Available Courses</div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4 text-center">
          <div className="text-2xl font-bold text-green-600">
            {filteredCourses.filter(c => c.free).length}
          </div>
          <div className="text-sm text-gray-600">Free Courses</div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4 text-center">
          <div className="text-2xl font-bold text-purple-600">
            {user?.enrolledCourses.length || 0}
          </div>
          <div className="text-sm text-gray-600">Enrolled</div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4 text-center">
          <div className="text-2xl font-bold text-orange-600">50+</div>
          <div className="text-sm text-gray-600">Providers</div>
        </div>
      </div>

      {/* Course Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map(course => {
          const isEnrolled = user?.enrolledCourses.includes(course.id);
          
          return (
            <div key={course.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="p-6">
                {/* Course Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-1">{course.title}</h3>
                    <p className="text-sm text-gray-600">{course.provider}</p>
                  </div>
                  {course.free && (
                    <span className="bg-green-100 text-green-700 text-xs font-medium px-2 py-1 rounded-full">
                      Free
                    </span>
                  )}
                </div>

                <p className="text-gray-600 text-sm mb-4 line-clamp-3">{course.description}</p>

                {/* Course Details */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-700">
                    <Clock className="h-4 w-4 mr-2" />
                    <span>{course.duration}</span>
                    <span className="mx-2">•</span>
                    <span className={`px-2 py-0.5 rounded text-xs ${
                      course.level === 'Beginner' ? 'bg-green-100 text-green-700' :
                      course.level === 'Intermediate' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {course.level}
                    </span>
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-700">
                    <Star className="h-4 w-4 mr-2 text-yellow-500" />
                    <span>{course.rating}/5.0</span>
                    {!course.free && (
                      <>
                        <span className="mx-2">•</span>
                        <DollarSign className="h-4 w-4 mr-1" />
                        <span>₹{course.price.toLocaleString()}</span>
                      </>
                    )}
                  </div>

                  {course.certificateAvailable && (
                    <div className="flex items-center text-sm text-gray-700">
                      <Award className="h-4 w-4 mr-2 text-blue-600" />
                      <span>Certificate available</span>
                    </div>
                  )}
                </div>

                {/* Skills */}
                <div className="mb-4">
                  <p className="text-sm font-medium text-gray-700 mb-2">Skills you'll learn:</p>
                  <div className="flex flex-wrap gap-1">
                    {course.skills.slice(0, 3).map(skill => (
                      <span
                        key={skill}
                        className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded"
                      >
                        {skill}
                      </span>
                    ))}
                    {course.skills.length > 3 && (
                      <span className="text-xs text-gray-500">
                        +{course.skills.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  {isEnrolled ? (
                    <button
                      disabled
                      className="flex-1 bg-gray-100 text-gray-500 py-2 px-4 rounded-lg font-medium"
                    >
                      Enrolled
                    </button>
                  ) : (
                    <button
                      onClick={() => handleEnroll(course.id)}
                      className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                    >
                      {course.free ? 'Enroll Free' : `Enroll ₹${course.price.toLocaleString()}`}
                    </button>
                  )}
                  <a
                    href={course.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredCourses.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <Search className="h-16 w-16 mx-auto" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No courses found</h3>
          <p className="text-gray-600">
            Try adjusting your search terms or filters to find relevant courses.
          </p>
        </div>
      )}
    </div>
  );
};

export default Courses;
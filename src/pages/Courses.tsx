import React, { useState } from 'react';
import { Search, Filter, Star, Clock, DollarSign, Award, ExternalLink, CheckCircle, BookOpen } from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { useUser } from '../context/UserContext';

const Courses: React.FC = () => {
  const { courses } = useCareer();
  const { user, enrollInCourse } = useUser();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [showFreeOnly, setShowFreeOnly] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [enrolledToast, setEnrolledToast] = useState<string | null>(null);

  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  // All courses with real, working URLs
  const mockCourses = {
    Beginner: [
      {
        id: 'html-css-basics',
        title: 'HTML & CSS for Beginners',
        description: 'Build your first websites from scratch. Learn HTML structure, CSS styling, and responsive design basics in this free, beginner-friendly course.',
        provider: 'freeCodeCamp',
        free: true,
        duration: '5 hours',
        level: 'Beginner',
        rating: 4.8,
        price: 0,
        certificateAvailable: true,
        skills: ['HTML', 'CSS', 'Responsive Design', 'Web Basics'],
        url: 'https://www.freecodecamp.org/learn/2022/responsive-web-design/'
      },
      {
        id: 'git-github-basics',
        title: 'Git & GitHub Crash Course',
        description: 'Learn version control with Git and GitHub — an essential skill for every developer. Covers commits, branches, pull requests, and collaboration.',
        provider: 'YouTube – Traversy Media',
        free: true,
        duration: '1.5 hours',
        level: 'Beginner',
        rating: 4.7,
        price: 0,
        certificateAvailable: false,
        skills: ['Git', 'GitHub', 'Version Control', 'Collaboration'],
        url: 'https://www.youtube.com/watch?v=SWYqp7iY_Tc'
      },
      {
        id: 'cs50-intro',
        title: "CS50: Introduction to Computer Science",
        description: "Harvard's world-famous intro CS course. No prior experience required. Covers C, Python, SQL, web development and more with hands-on problem sets.",
        provider: 'Harvard / edX',
        free: true,
        duration: '11 weeks',
        level: 'Beginner',
        rating: 4.9,
        price: 0,
        certificateAvailable: true,
        skills: ['C', 'Python', 'Algorithms', 'Web Development'],
        url: 'https://www.edx.org/learn/computer-science/harvard-university-cs50-s-introduction-to-computer-science'
      },
    ],
    Intermediate: [
      {
        id: 'react-intermediate',
        title: 'React — The Complete Guide',
        description: 'Master React with hooks, Redux, React Router, Next.js and more. Includes real-world projects and is updated to the latest React version.',
        provider: 'Udemy',
        free: false,
        duration: '48 hours',
        level: 'Intermediate',
        rating: 4.7,
        price: 2999,
        certificateAvailable: true,
        skills: ['React', 'Redux', 'Hooks', 'Next.js'],
        url: 'https://www.udemy.com/course/react-the-complete-guide-incl-redux/'
      },
      {
        id: 'js-advanced',
        title: 'JavaScript Algorithms & Data Structures',
        description: 'Learn design patterns, functional programming, and modern JS techniques. Completely free certification from freeCodeCamp.',
        provider: 'freeCodeCamp',
        free: true,
        duration: '300 hours',
        level: 'Intermediate',
        rating: 4.5,
        price: 0,
        certificateAvailable: true,
        skills: ['Algorithms', 'Data Structures', 'ES6+', 'Functional Programming'],
        url: 'https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/'
      },
      {
        id: 'node-backend',
        title: 'Node.js, Express, MongoDB & More',
        description: 'Build scalable backend services with Express, MongoDB, Mongoose, and REST APIs. Includes authentication, security, and real-world deployment.',
        provider: 'Udemy',
        free: false,
        duration: '42 hours',
        level: 'Intermediate',
        rating: 4.8,
        price: 1999,
        certificateAvailable: true,
        skills: ['Node.js', 'Express', 'MongoDB', 'REST APIs'],
        url: 'https://www.udemy.com/course/nodejs-express-mongodb-bootcamp/'
      },
      {
        id: 'python-data-analysis',
        title: 'Data Analysis with Python',
        description: 'Learn Pandas, NumPy, and Matplotlib for data analysis. Free certification course from freeCodeCamp covering real-world data projects.',
        provider: 'freeCodeCamp',
        free: true,
        duration: '300 hours',
        level: 'Intermediate',
        rating: 4.6,
        price: 0,
        certificateAvailable: true,
        skills: ['Python', 'Pandas', 'NumPy', 'Data Visualization'],
        url: 'https://www.freecodecamp.org/learn/data-analysis-with-python/'
      },
    ],
    Advanced: [
      {
        id: 'ml-specialization',
        title: 'Machine Learning Specialization',
        description: 'Andrew Ng\'s legendary ML course — covers supervised learning, neural networks, and real-world ML systems. Industry gold standard.',
        provider: 'Coursera – Stanford / DeepLearning.AI',
        free: false,
        duration: '3 months',
        level: 'Advanced',
        rating: 4.9,
        price: 4999,
        certificateAvailable: true,
        skills: ['Machine Learning', 'Neural Networks', 'TensorFlow', 'Python'],
        url: 'https://www.coursera.org/specializations/machine-learning-introduction'
      },
      {
        id: 'aws-cloud-practitioner',
        title: 'AWS Cloud Practitioner Essentials',
        description: 'Official Amazon training to prepare for the AWS Cloud Practitioner certification exam. Covers core AWS services, cloud concepts, security and pricing.',
        provider: 'AWS / Coursera',
        free: false,
        duration: '20 hours',
        level: 'Advanced',
        rating: 4.8,
        price: 3999,
        certificateAvailable: true,
        skills: ['AWS', 'Cloud Computing', 'DevOps', 'Security'],
        url: 'https://www.coursera.org/learn/aws-cloud-practitioner-essentials'
      },
      {
        id: 'advanced-algorithms',
        title: 'Algorithms Specialization',
        description: 'Stanford\'s rigorous 4-course algorithms specialization. Covers divide-and-conquer, graph algorithms, dynamic programming, and NP-completeness.',
        provider: 'Coursera – Stanford',
        free: false,
        duration: '4 months',
        level: 'Advanced',
        rating: 4.7,
        price: 3499,
        certificateAvailable: true,
        skills: ['Algorithms', 'Data Structures', 'Dynamic Programming', 'Graph Theory'],
        url: 'https://www.coursera.org/specializations/algorithms'
      },
      {
        id: 'fullstack-open',
        title: 'Full Stack Open',
        description: 'University of Helsinki\'s free, comprehensive full stack course. Covers React, Node.js, GraphQL, TypeScript, CI/CD, Docker, and React Native.',
        provider: 'University of Helsinki',
        free: true,
        duration: '12 weeks',
        level: 'Advanced',
        rating: 4.9,
        price: 0,
        certificateAvailable: true,
        skills: ['React', 'Node.js', 'TypeScript', 'GraphQL', 'Docker'],
        url: 'https://fullstackopen.com/en/'
      },
      {
        id: 'deep-learning-ai',
        title: 'Deep Learning Specialization',
        description: 'Master neural networks, CNNs, RNNs, LSTM, and transformers with Andrew Ng. Hands-on with TensorFlow. Ideal for aspiring AI engineers.',
        provider: 'Coursera – DeepLearning.AI',
        free: false,
        duration: '5 months',
        level: 'Advanced',
        rating: 4.9,
        price: 5999,
        certificateAvailable: true,
        skills: ['Deep Learning', 'CNNs', 'RNNs', 'TensorFlow'],
        url: 'https://www.coursera.org/specializations/deep-learning'
      }
    ]
  };

  // Combine context courses (with real URLs already in CareerContext) + all mock courses
  const contextCoursesWithUrls = courses.map(c => ({
    ...c,
    url: c.url || 'https://coursera.org',
  }));

  const allCourses = [
    ...contextCoursesWithUrls,
    ...mockCourses.Beginner,
    ...mockCourses.Intermediate,
    ...mockCourses.Advanced,
  ];

  const filteredCourses = allCourses.filter(course => {
    const matchesSearch =
      course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesLevel = selectedLevel === 'All' || course.level === selectedLevel;
    const matchesFree = !showFreeOnly || course.free;
    return matchesSearch && matchesLevel && matchesFree;
  });

  const handleEnroll = (courseId: string, courseUrl: string, courseTitle: string) => {
    enrollInCourse(courseId);
    // Show a brief toast then open the course
    setEnrolledToast(courseTitle);
    setTimeout(() => {
      setEnrolledToast(null);
      window.open(courseUrl, '_blank', 'noopener,noreferrer');
    }, 1200);
  };

  const handleGoToCourse = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

      {/* Enrolled Toast Notification */}
      {enrolledToast && (
        <div className="fixed top-6 right-6 z-50 bg-green-600 text-white px-5 py-3 rounded-xl shadow-lg flex items-center gap-3 animate-bounce">
          <CheckCircle className="h-5 w-5 flex-shrink-0" />
          <div>
            <p className="font-semibold text-sm">Enrolled successfully!</p>
            <p className="text-xs opacity-90 truncate max-w-[200px]">{enrolledToast}</p>
          </div>
        </div>
      )}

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

          <div>
            <label className="flex items-center cursor-pointer">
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
            <div key={course.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow flex flex-col">
              <div className="p-6 flex flex-col flex-1">

                {/* Course Header */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1 pr-2">
                    <h3 className="text-base font-bold text-gray-900 mb-1 leading-snug">{course.title}</h3>
                    <p className="text-xs text-blue-600 font-medium">{course.provider}</p>
                  </div>
                  {course.free ? (
                    <span className="bg-green-100 text-green-700 text-xs font-semibold px-2 py-1 rounded-full flex-shrink-0">
                      FREE
                    </span>
                  ) : (
                    <span className="bg-gray-100 text-gray-600 text-xs font-semibold px-2 py-1 rounded-full flex-shrink-0">
                      PAID
                    </span>
                  )}
                </div>

                <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-1">{course.description}</p>

                {/* Course Details */}
                <div className="space-y-1.5 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <Clock className="h-3.5 w-3.5 mr-2 flex-shrink-0" />
                    <span>{course.duration}</span>
                    <span className="mx-2">•</span>
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                      course.level === 'Beginner' ? 'bg-green-100 text-green-700' :
                      course.level === 'Intermediate' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {course.level}
                    </span>
                  </div>

                  <div className="flex items-center text-sm text-gray-600">
                    <Star className="h-3.5 w-3.5 mr-2 text-yellow-500 flex-shrink-0" />
                    <span className="font-medium">{course.rating}</span>
                    <span className="text-gray-400 ml-1">/5.0</span>
                    {!course.free && (
                      <>
                        <span className="mx-2">•</span>
                        <DollarSign className="h-3.5 w-3.5 mr-0.5 flex-shrink-0" />
                        <span className="font-medium">₹{course.price.toLocaleString()}</span>
                      </>
                    )}
                  </div>

                  {course.certificateAvailable && (
                    <div className="flex items-center text-sm text-gray-600">
                      <Award className="h-3.5 w-3.5 mr-2 text-blue-500 flex-shrink-0" />
                      <span>Certificate available</span>
                    </div>
                  )}
                </div>

                {/* Skills */}
                <div className="mb-5">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Skills you'll learn</p>
                  <div className="flex flex-wrap gap-1">
                    {course.skills.slice(0, 3).map(skill => (
                      <span key={skill} className="bg-blue-50 text-blue-700 text-xs px-2 py-0.5 rounded-full border border-blue-100">
                        {skill}
                      </span>
                    ))}
                    {course.skills.length > 3 && (
                      <span className="text-xs text-gray-400 self-center">
                        +{course.skills.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 mt-auto">
                  {isEnrolled ? (
                    <>
                      {/* Already enrolled — show "Go to Course" */}
                      <button
                        onClick={() => handleGoToCourse(course.url)}
                        className="flex-1 flex items-center justify-center gap-2 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors font-medium text-sm"
                      >
                        <BookOpen className="h-4 w-4" />
                        Go to Course
                      </button>
                      <span className="flex items-center justify-center px-3 bg-green-50 border border-green-200 rounded-lg">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      </span>
                    </>
                  ) : (
                    <>
                      {/* Not enrolled — Enroll button */}
                      <button
                        onClick={() => handleEnroll(course.id, course.url, course.title)}
                        className={`flex-1 py-2 px-4 rounded-lg font-medium text-sm transition-colors ${
                          course.free
                            ? 'bg-green-600 text-white hover:bg-green-700'
                            : 'bg-blue-600 text-white hover:bg-blue-700'
                        }`}
                      >
                        {course.free ? '🎓 Enroll Free' : `Enroll — ₹${course.price.toLocaleString()}`}
                      </button>

                      {/* External link — preview before enrolling */}
                      <a
                        href={course.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Preview course"
                        className="flex items-center justify-center px-3 border border-gray-300 rounded-lg hover:bg-gray-50 hover:border-blue-400 transition-colors text-gray-500 hover:text-blue-600"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </>
                  )}
                </div>

              </div>
            </div>
          );
        })}
      </div>

      {filteredCourses.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-300 mb-4">
            <Search className="h-16 w-16 mx-auto" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No courses found</h3>
          <p className="text-gray-600">
            Try adjusting your search terms or filters to find relevant courses.
          </p>
          <button
            onClick={() => { setSearchTerm(''); setSelectedLevel('All'); setShowFreeOnly(false); }}
            className="mt-4 px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default Courses;
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  TrendingUp, 
  Target, 
  BookOpen, 
  Award, 
  Zap, 
  Users,
  ArrowRight,
  Brain,
  Globe,
  CheckCircle
} from 'lucide-react';
import { useUser } from '../context/UserContext';

const Dashboard: React.FC = () => {
  const { user } = useUser();

  const quickActions = [
    {
      title: 'Take Career Assessment',
      description: 'Discover your strengths and interests',
      icon: Target,
      link: '/assessment',
      color: 'bg-blue-500',
      completed: user?.completedAssessment
    },
    {
      title: 'Explore Career Paths',
      description: 'Find careers that match your profile',
      icon: TrendingUp,
      link: '/career-paths',
      color: 'bg-green-500'
    },
    {
      title: 'Find Courses',
      description: 'Upskill with free and paid courses',
      icon: BookOpen,
      link: '/courses',
      color: 'bg-purple-500'
    },
    {
      title: 'Apply for Scholarships',
      description: 'Get financial aid for your education',
      icon: Award,
      link: '/scholarships',
      color: 'bg-orange-500'
    }
  ];

  const stats = [
    { label: 'Career Paths', value: '50+', icon: TrendingUp },
    { label: 'Free Courses', value: '500+', icon: BookOpen },
    { label: 'Scholarships', value: '100+', icon: Award },
    { label: 'Mentors', value: '200+', icon: Users }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl text-white p-6 md:p-8 mb-8">
        <div className="flex items-center mb-4">
          <Brain className="h-12 w-12 mr-4" />
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">
              Welcome to EduVerse
            </h1>
            <p className="text-blue-100 text-sm md:text-base">
              AI-Powered Career Guidance for Rural Students
            </p>
          </div>
        </div>
        
        {user?.name ? (
          <p className="text-lg">Hello, {user.name}! Ready to explore your future?</p>
        ) : (
          <p className="text-lg">Your journey to a successful career starts here!</p>
        )}
        
        <div className="mt-6 flex flex-wrap gap-4">
          <div className="flex items-center text-blue-100">
            <Globe className="h-4 w-4 mr-2" />
            <span className="text-sm">Works Offline</span>
          </div>
          <div className="flex items-center text-blue-100">
            <CheckCircle className="h-4 w-4 mr-2" />
            <span className="text-sm">Local Language Support</span>
          </div>
          <div className="flex items-center text-blue-100">
            <Zap className="h-4 w-4 mr-2" />
            <span className="text-sm">AI-Powered Recommendations</span>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Get Started</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, index) => (
            <Link
              key={index}
              to={action.link}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 relative overflow-hidden group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`${action.color} p-3 rounded-lg`}>
                  <action.icon className="h-6 w-6 text-white" />
                </div>
                {action.completed && (
                  <CheckCircle className="h-5 w-5 text-green-500" />
                )}
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{action.title}</h3>
              <p className="text-sm text-gray-600 mb-4">{action.description}</p>
              <div className="flex items-center text-blue-600 group-hover:text-blue-700">
                <span className="text-sm font-medium">Start Now</span>
                <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Platform Statistics</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="flex justify-center mb-2">
                <stat.icon className="h-8 w-8 text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Features Overview */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Why Choose EduVerse?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="bg-blue-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Brain className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">AI-Powered Guidance</h3>
            <p className="text-sm text-gray-600">
              Get personalized career recommendations based on your interests and strengths
            </p>
          </div>
          <div className="text-center">
            <div className="bg-green-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Globe className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Offline Access</h3>
            <p className="text-sm text-gray-600">
              Access content even in low-connectivity areas with our offline-first design
            </p>
          </div>
          <div className="text-center">
            <div className="bg-purple-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Zap className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Skill Development</h3>
            <p className="text-sm text-gray-600">
              15-minute daily modules to build job-ready skills at your own pace
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
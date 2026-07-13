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
import { useTranslation } from 'react-i18next';

const Dashboard: React.FC = () => {
  const { user } = useUser();
  const { t } = useTranslation();

  const quickActions = [
    {
      title: t('home.takeAssessment'),
      description: t('home.assessmentDesc'),
      icon: Target,
      link: '/assessment',
      color: 'bg-blue-500',
      completed: user?.completedAssessment
    },
    {
      title: t('home.exploreCareers'),
      description: t('home.exploreCareersDesc'),
      icon: TrendingUp,
      link: '/career-paths',
      color: 'bg-green-500'
    },
    {
      title: t('home.findCourses'),
      description: t('home.findCoursesDesc'),
      icon: BookOpen,
      link: '/courses',
      color: 'bg-purple-500'
    },
    {
      title: t('home.applyScholarships'),
      description: t('home.applyScholarshipsDesc'),
      icon: Award,
      link: '/scholarships',
      color: 'bg-orange-500'
    }
  ];

  const stats = [
    { label: t('nav.careerPaths'), value: '50+', icon: TrendingUp },
    { label: t('nav.courses'), value: '500+', icon: BookOpen },
    { label: t('nav.scholarships'), value: '100+', icon: Award },
    { label: t('nav.mentors'), value: '200+', icon: Users }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl text-white p-6 md:p-8 mb-8">
        <div className="flex items-center mb-4">
          <Brain className="h-12 w-12 mr-4" />
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">
              {t('home.welcome')}
            </h1>
            <p className="text-blue-100 text-sm md:text-base">
              {t('home.tagline')}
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
            <span className="text-sm">{t('home.worksOnline')}</span>
          </div>
          <div className="flex items-center text-blue-100">
            <CheckCircle className="h-4 w-4 mr-2" />
            <span className="text-sm">{t('home.localLanguage')}</span>
          </div>
          <div className="flex items-center text-blue-100">
            <Zap className="h-4 w-4 mr-2" />
            <span className="text-sm">{t('home.aiRecommendations')}</span>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">{t('home.getStarted')}</h2>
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
                <span className="text-sm font-medium">{t('home.startNow')}</span>
                <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-6">{t('home.platformStats')}</h2>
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
        <h2 className="text-xl font-bold text-gray-900 mb-6">{t('home.whyChoose')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="bg-blue-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Brain className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">{t('home.aiGuidance')}</h3>
            <p className="text-sm text-gray-600">
              {t('home.aiGuidanceDesc')}
            </p>
          </div>
          <div className="text-center">
            <div className="bg-green-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Globe className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">{t('home.offlineAccess')}</h3>
            <p className="text-sm text-gray-600">
              {t('home.offlineAccessDesc')}
            </p>
          </div>
          <div className="text-center">
            <div className="bg-purple-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Zap className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">{t('home.skillDev')}</h3>
            <p className="text-sm text-gray-600">
              {t('home.skillDevDesc')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
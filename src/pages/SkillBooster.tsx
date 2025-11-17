import React, { useState } from 'react';
import { Play, CheckCircle, Clock, Star, Award, Target, TrendingUp } from 'lucide-react';
import { useUser } from '../context/UserContext';

interface SkillModule {
  id: string;
  title: string;
  description: string;
  duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  category: string;
  lessons: Lesson[];
  completed?: boolean;
}

interface Lesson {
  id: string;
  title: string;
  type: 'video' | 'reading' | 'quiz' | 'exercise';
  duration: string;
  completed?: boolean;
}

const SkillBooster: React.FC = () => {
  const { user, completeSkill } = useUser();
  const [selectedModule, setSelectedModule] = useState<SkillModule | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Programming', 'Data Science', 'Design', 'Business', 'Communication'];

  const skillModules: SkillModule[] = [
    {
      id: 'python-basics',
      title: 'Python Programming Fundamentals',
      description: 'Learn the basics of Python programming in bite-sized daily lessons.',
      duration: '15 min/day × 14 days',
      difficulty: 'Beginner',
      category: 'Programming',
      lessons: [
        { id: 'lesson1', title: 'Variables and Data Types', type: 'video', duration: '8 min' },
        { id: 'lesson2', title: 'Basic Operations', type: 'reading', duration: '5 min' },
        { id: 'lesson3', title: 'Practice: Simple Calculator', type: 'exercise', duration: '12 min' },
        { id: 'lesson4', title: 'Knowledge Check', type: 'quiz', duration: '3 min' }
      ]
    },
    {
      id: 'data-analysis',
      title: 'Introduction to Data Analysis',
      description: 'Master data analysis concepts with practical examples and exercises.',
      duration: '15 min/day × 10 days',
      difficulty: 'Intermediate',
      category: 'Data Science',
      lessons: [
        { id: 'lesson1', title: 'What is Data Analysis?', type: 'video', duration: '6 min' },
        { id: 'lesson2', title: 'Types of Data', type: 'reading', duration: '4 min' },
        { id: 'lesson3', title: 'Basic Statistics', type: 'video', duration: '8 min' },
        { id: 'lesson4', title: 'Practice with Real Data', type: 'exercise', duration: '10 min' }
      ]
    },
    {
      id: 'ui-design',
      title: 'UI/UX Design Principles',
      description: 'Learn essential design principles for creating user-friendly interfaces.',
      duration: '15 min/day × 12 days',
      difficulty: 'Beginner',
      category: 'Design',
      lessons: [
        { id: 'lesson1', title: 'Design Fundamentals', type: 'video', duration: '7 min' },
        { id: 'lesson2', title: 'Color Theory', type: 'reading', duration: '6 min' },
        { id: 'lesson3', title: 'Typography Basics', type: 'video', duration: '8 min' },
        { id: 'lesson4', title: 'Design Challenge', type: 'exercise', duration: '15 min' }
      ]
    },
    {
      id: 'communication',
      title: 'Effective Communication Skills',
      description: 'Develop professional communication skills for career success.',
      duration: '15 min/day × 8 days',
      difficulty: 'Beginner',
      category: 'Communication',
      lessons: [
        { id: 'lesson1', title: 'Active Listening', type: 'video', duration: '6 min' },
        { id: 'lesson2', title: 'Written Communication', type: 'reading', duration: '8 min' },
        { id: 'lesson3', title: 'Presentation Skills', type: 'video', duration: '10 min' },
        { id: 'lesson4', title: 'Role-play Exercise', type: 'exercise', duration: '12 min' }
      ]
    }
  ];

  const filteredModules = skillModules.filter(module => {
    const matchesCategory = selectedCategory === 'All' || module.category === selectedCategory;
    return matchesCategory;
  });

  const completedSkills = user?.completedSkills || [];
  const completedModules = filteredModules.filter(module => completedSkills.includes(module.id));

  const handleStartModule = (module: SkillModule) => {
    setSelectedModule(module);
  };

  const handleCompleteModule = (moduleId: string) => {
    completeSkill(moduleId);
    setSelectedModule(null);
  };

  if (selectedModule) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Module Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <button
            onClick={() => setSelectedModule(null)}
            className="text-blue-600 hover:text-blue-700 mb-4"
          >
            ← Back to Skill Booster
          </button>
          
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">{selectedModule.title}</h1>
              <p className="text-gray-600 mb-4">{selectedModule.description}</p>
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <span className="flex items-center">
                  <Clock className="h-4 w-4 mr-1" />
                  {selectedModule.duration}
                </span>
                <span className={`px-2 py-1 rounded text-xs font-medium ${
                  selectedModule.difficulty === 'Beginner' ? 'bg-green-100 text-green-700' :
                  selectedModule.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {selectedModule.difficulty}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Lessons */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">Lessons</h2>
          {selectedModule.lessons.map((lesson, index) => (
            <div key={lesson.id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">{index + 1}</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{lesson.title}</h3>
                    <div className="flex items-center text-sm text-gray-500 mt-1">
                      <span className="capitalize">{lesson.type}</span>
                      <span className="mx-2">•</span>
                      <Clock className="h-3 w-3 mr-1" />
                      {lesson.duration}
                    </div>
                  </div>
                </div>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center">
                  <Play className="h-4 w-4 mr-2" />
                  Start
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Complete Module Button */}
        <div className="mt-8 text-center">
          <button
            onClick={() => handleCompleteModule(selectedModule.id)}
            className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold"
          >
            Complete Module
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Skill Booster</h1>
        <p className="text-gray-600">
          Build job-ready skills with 15-minute daily learning modules
        </p>
      </div>

      {/* Progress Overview */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">{completedModules.length}</div>
            <div className="text-sm text-gray-600">Completed Modules</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">
              {completedModules.length * 15}
            </div>
            <div className="text-sm text-gray-600">Minutes Learned</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">
              {Math.ceil((completedModules.length / filteredModules.length) * 100) || 0}%
            </div>
            <div className="text-sm text-gray-600">Progress</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-600 mb-2">7</div>
            <div className="text-sm text-gray-600">Day Streak</div>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="mb-6">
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

      {/* Skill Modules */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredModules.map(module => {
          const isCompleted = completedSkills.includes(module.id);
          
          return (
            <div key={module.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{module.title}</h3>
                    <p className="text-gray-600 text-sm mb-3">{module.description}</p>
                  </div>
                  {isCompleted && (
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0" />
                  )}
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <Clock className="h-4 w-4 mr-2" />
                    {module.duration}
                  </div>
                  <div className="flex items-center text-sm">
                    <Target className="h-4 w-4 mr-2 text-purple-600" />
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                      module.difficulty === 'Beginner' ? 'bg-green-100 text-green-700' :
                      module.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {module.difficulty}
                    </span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Award className="h-4 w-4 mr-2 text-blue-600" />
                    {module.category}
                  </div>
                </div>

                {/* Lessons Preview */}
                <div className="mb-4">
                  <div className="text-sm font-medium text-gray-700 mb-2">
                    {module.lessons.length} Lessons
                  </div>
                  <div className="space-y-1">
                    {module.lessons.slice(0, 2).map(lesson => (
                      <div key={lesson.id} className="text-xs text-gray-600 flex items-center">
                        <span className="w-1 h-1 bg-gray-400 rounded-full mr-2"></span>
                        {lesson.title}
                      </div>
                    ))}
                    {module.lessons.length > 2 && (
                      <div className="text-xs text-gray-500">
                        +{module.lessons.length - 2} more lessons
                      </div>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => handleStartModule(module)}
                  disabled={isCompleted}
                  className={`w-full py-2 px-4 rounded-lg font-medium transition-colors ${
                    isCompleted
                      ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  {isCompleted ? 'Completed' : 'Start Learning'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredModules.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <Target className="h-16 w-16 mx-auto" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No modules found</h3>
          <p className="text-gray-600">
            Try selecting a different category to find relevant skill modules.
          </p>
        </div>
      )}
    </div>
  );
};

export default SkillBooster;
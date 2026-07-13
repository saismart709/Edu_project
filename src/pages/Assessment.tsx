import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Target, Clock, Award, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCareer } from '../context/CareerContext';

interface Question {
  id: number;
  text: string;
  options: string[];
}

const CareerAssessment: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [recommendedCareerId, setRecommendedCareerId] = useState<string | null>(null);

  const navigate = useNavigate();
  const { getCareerById } = useCareer();

  const questions: Question[] = [
    {
      id: 1,
      text: "Which of these activities do you enjoy the most?",
      options: [
        "Solving complex mathematical problems",
        "Designing creative visuals or interfaces",
        "Helping and caring for others",
        "Analyzing data and patterns",
        "Leading and organizing teams"
      ]
    },
    {
      id: 2,
      text: "What type of work environment do you prefer?",
      options: [
        "Structured and predictable",
        "Creative and flexible",
        "Fast-paced and dynamic",
        "Quiet and focused",
        "Collaborative and team-oriented"
      ]
    },
    {
      id: 3,
      text: "Which skills do you consider your strongest?",
      options: [
        "Logical reasoning and analysis",
        "Creativity and artistic ability",
        "Communication and empathy",
        "Technical and computer skills",
        "Leadership and decision-making"
      ]
    },
    {
      id: 4,
      text: "What subjects interest you the most?",
      options: [
        "Mathematics and physics",
        "Arts and design",
        "Psychology and sociology",
        "Computer science and technology",
        "Business and economics"
      ]
    },
    {
      id: 5,
      text: "How do you approach problem-solving?",
      options: [
        "Systematically, with step-by-step analysis",
        "Creatively, with out-of-the-box thinking",
        "Collaboratively, by discussing with others",
        "Technically, using tools and technology",
        "Strategically, considering the big picture"
      ]
    },
    {
      id: 6,
      text: "What type of projects do you enjoy working on?",
      options: [
        "Research and analysis projects",
        "Creative and design projects",
        "Community service projects",
        "Technical and coding projects",
        "Business development projects"
      ]
    },
    {
      id: 7,
      text: "Which of these values is most important to you in a career?",
      options: [
        "Intellectual challenge",
        "Creative expression",
        "Helping others",
        "Innovation and technology",
        "Financial success"
      ]
    },
    {
      id: 8,
      text: "How do you prefer to learn new things?",
      options: [
        "Through reading and research",
        "Through hands-on experimentation",
        "Through discussion and collaboration",
        "Through online courses and tutorials",
        "Through mentorship and observation"
      ]
    },
    {
      id: 9,
      text: "What kind of impact do you want to have through your work?",
      options: [
        "Scientific or technological advancement",
        "Aesthetic or cultural contribution",
        "Improving people's lives and wellbeing",
        "Creating efficient systems and solutions",
        "Building successful organizations"
      ]
    },
    {
      id: 10,
      text: "Which of these tasks would you find most satisfying?",
      options: [
        "Solving a complex equation",
        "Designing a beautiful user interface",
        "Counseling someone through a difficult time",
        "Building a software application",
        "Closing a business deal"
      ]
    },
    {
      id: 11,
      text: "How do you handle pressure and deadlines?",
      options: [
        "By carefully planning and organizing my work",
        "By thinking creatively to find solutions",
        "By seeking support and collaboration",
        "By focusing on technical solutions",
        "By prioritizing and delegating tasks"
      ]
    }
  ];

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const handleAnswerSelect = (optionIndex: number) => {
    setAnswers(prev => ({
      ...prev,
      [currentQuestion]: optionIndex
    }));
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      // Calculate assessment result
      let dataScore = 0;
      let cyberScore = 0;
      let gameScore = 0;

      Object.values(answers).forEach((answerIndex) => {
        if (answerIndex === 0 || answerIndex === 3) dataScore++; // Analytical / Data
        else if (answerIndex === 4 || answerIndex === 2) cyberScore++; // Technical / Systems
        else if (answerIndex === 1) gameScore++; // Creative / Design
      });

      let topCareer = 'data-scientist'; // Default
      if (cyberScore > dataScore && cyberScore > gameScore) topCareer = 'cybersecurity-specialist';
      if (gameScore > dataScore && gameScore > cyberScore) topCareer = 'game-developer';

      setRecommendedCareerId(topCareer);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const isNextDisabled = answers[currentQuestion] === undefined;

  if (recommendedCareerId) {
    const recommendedCareer = getCareerById(recommendedCareerId);
    
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 text-center p-10 animate-fade-in-up">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-blue-100 text-blue-600 rounded-full mb-6">
            <Award size={48} />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Your Recommended Career</h1>
          <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 mb-6">
            {recommendedCareer?.title || 'Technology Professional'}
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            {recommendedCareer?.description}
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={() => navigate(`/roadmap/${recommendedCareerId}`)}
              className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium shadow-md transition-colors flex items-center justify-center"
            >
              View My Roadmap <ArrowRight className="ml-2 h-5 w-5" />
            </button>
            <button
              onClick={() => {
                setRecommendedCareerId(null);
                setCurrentQuestion(0);
                setAnswers({});
              }}
              className="px-8 py-3 bg-white border-2 border-gray-200 hover:border-gray-300 text-gray-700 rounded-xl font-medium transition-colors"
            >
              Retake Assessment
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Career Assessment</h1>
        <p className="text-gray-600">Discover your strengths and interests to find the right career path</p>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700">
            Question {currentQuestion + 1} of {questions.length}
          </span>
          <span className="text-sm font-medium text-gray-700">
            {Math.round(progress)}% Complete
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div
            className="bg-blue-600 h-2.5 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          {questions[currentQuestion].text}
        </h2>

        {/* Options */}
        <div className="space-y-3 mb-6">
          {questions[currentQuestion].options.map((option, index) => (
            <div
              key={index}
              className={`p-4 border rounded-lg cursor-pointer transition-all ${
                answers[currentQuestion] === index
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-300 hover:border-blue-300 hover:bg-blue-50'
              }`}
              onClick={() => handleAnswerSelect(index)}
            >
              <div className="flex items-center">
                <div className={`w-5 h-5 rounded-full border flex items-center justify-center mr-3 ${
                  answers[currentQuestion] === index
                    ? 'border-blue-500 bg-blue-500'
                    : 'border-gray-400'
                }`}>
                  {answers[currentQuestion] === index && (
                    <div className="w-2 h-2 rounded-full bg-white"></div>
                  )}
                </div>
                <span className="text-gray-700">{option}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation */}
        <div className="flex justify-between pt-4 border-t">
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className={`flex items-center px-4 py-2 rounded-lg ${
              currentQuestion === 0
                ? 'text-gray-400 cursor-not-allowed'
                : 'text-blue-600 hover:bg-blue-50'
            }`}
          >
            <ChevronLeft className="h-5 w-5 mr-1" />
            Previous
          </button>
          
          <button
            onClick={handleNext}
            disabled={isNextDisabled}
            className={`flex items-center px-4 py-2 rounded-lg ${
              isNextDisabled
                ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {currentQuestion === questions.length - 1 ? 'Complete Assessment' : 'Next'}
            <ChevronRight className="h-5 w-5 ml-1" />
          </button>
        </div>
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div className="bg-blue-50 rounded-lg p-4 flex items-start">
          <Target className="h-6 w-6 text-blue-600 mr-3 mt-1" />
          <div>
            <h3 className="font-medium text-gray-900">What we assess</h3>
            <p className="text-sm text-gray-600">Your interests, skills, values, and personality traits</p>
          </div>
        </div>
        <div className="bg-green-50 rounded-lg p-4 flex items-start">
          <Clock className="h-6 w-6 text-green-600 mr-3 mt-1" />
          <div>
            <h3 className="font-medium text-gray-900">Time commitment</h3>
            <p className="text-sm text-gray-600">Takes about 10-15 minutes to complete</p>
          </div>
        </div>
      </div>

      {/* Progress Indicator */}
      <div className="bg-gray-50 rounded-lg p-4">
        <h3 className="font-medium text-gray-900 mb-2">Your progress</h3>
        <div className="flex flex-wrap gap-2">
          {questions.map((_, index) => (
            <div
              key={index}
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                answers[index] !== undefined
                  ? 'bg-blue-600 text-white'
                  : currentQuestion === index
                  ? 'bg-blue-100 text-blue-600 border-2 border-blue-600'
                  : 'bg-gray-200 text-gray-600'
              }`}
            >
              {index + 1}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CareerAssessment;
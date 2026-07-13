import React, { useState } from 'react';
import { PlayCircle, CheckCircle, Lock, BookOpen, HelpCircle, Award, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

interface Step {
  id: string;
  type: 'start' | 'lesson' | 'quiz' | 'complete';
  title: string;
}

const steps: Step[] = [
  { id: 'start', type: 'start', title: 'Start Course' },
  { id: 'lesson1', type: 'lesson', title: 'Lesson 1' },
  { id: 'lesson2', type: 'lesson', title: 'Lesson 2' },
  { id: 'lesson3', type: 'lesson', title: 'Lesson 3' },
  { id: 'quiz', type: 'quiz', title: 'Course Quiz' },
  { id: 'complete', type: 'complete', title: 'Complete Module' }
];

export default function CourseModule() {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  const progress = Math.round((currentStepIndex / (steps.length - 1)) * 100);

  const handleNext = () => {
    if (currentStepIndex < steps.length - 1) {
      setCurrentStepIndex((prev) => prev + 1);
    } else if (currentStepIndex === steps.length - 1) {
      setIsCompleted(true);
      triggerConfetti();
    }
  };

  const triggerConfetti = () => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: ReturnType<typeof setInterval> = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
      });
    }, 250);
  };

  return (
    <div className="max-w-3xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
        <div className="p-8 border-b border-gray-100 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
          <h1 className="text-3xl font-bold mb-4">React Fundamentals Module</h1>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm font-medium">
              <span>Progress</span>
              <span>{isCompleted ? 100 : progress}%</span>
            </div>
            {/* Progress Bar Container */}
            <div className="h-4 w-full bg-white rounded-full overflow-hidden shadow-inner">
              {/* Progress Fill */}
              <div 
                className="h-full bg-blue-400 transition-all duration-500 ease-out"
                style={{ width: `${isCompleted ? 100 : progress}%` }}
              />
            </div>
          </div>
        </div>

        <div className="p-8">
          <div className="space-y-6">
            {steps.map((step, index) => {
              const isPast = index < currentStepIndex || isCompleted;
              const isCurrent = index === currentStepIndex && !isCompleted;

              let Icon = Lock;
              if (isPast) Icon = CheckCircle;
              else if (step.type === 'start' && isCurrent) Icon = PlayCircle;
              else if (step.type === 'lesson' && isCurrent) Icon = BookOpen;
              else if (step.type === 'quiz' && isCurrent) Icon = HelpCircle;
              else if (step.type === 'complete' && isCurrent) Icon = Award;

              return (
                <div 
                  key={step.id} 
                  className={`flex items-center p-4 rounded-xl border-2 transition-all duration-300 ${
                    isCurrent ? 'border-blue-500 bg-blue-50 shadow-md transform scale-105 my-8' : 
                    isPast ? 'border-green-200 bg-green-50/50 opacity-80' : 
                    'border-gray-100 bg-gray-50 opacity-60'
                  }`}
                >
                  <div className={`p-3 rounded-full mr-4 ${
                    isCurrent ? 'bg-blue-100 text-blue-600' :
                    isPast ? 'bg-green-100 text-green-600' :
                    'bg-gray-200 text-gray-400'
                  }`}>
                    <Icon size={24} className={isPast ? 'text-green-600' : ''} />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className={`font-semibold text-lg ${
                      isCurrent ? 'text-blue-900' : 
                      isPast ? 'text-green-800' : 
                      'text-gray-500'
                    }`}>
                      {step.title}
                    </h3>
                    <p className={`text-sm ${
                      isCurrent ? 'text-blue-700' : 
                      isPast ? 'text-green-600' : 
                      'text-gray-400'
                    }`}>
                      {isPast ? 'Completed' : isCurrent ? 'In Progress' : 'Locked'}
                    </p>
                  </div>

                  {isCurrent && (
                    <button
                      onClick={handleNext}
                      className="flex items-center px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors duration-200 shadow-sm"
                    >
                      {step.type === 'quiz' ? 'Pass Quiz' : step.type === 'complete' ? 'Finish Module' : 'Complete'}
                      <ArrowRight size={18} className="ml-2" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {isCompleted && (
            <div className="mt-10 p-8 bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-yellow-200 rounded-2xl text-center shadow-lg animate-fade-in-up">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-yellow-100 text-yellow-600 rounded-full mb-4 shadow-inner">
                <Award size={40} />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Module Completed!</h2>
              <p className="text-gray-600 mb-6">Congratulations! You have successfully completed this module and earned your certificate.</p>
              <button 
                onClick={() => {
                  setCurrentStepIndex(0);
                  setIsCompleted(false);
                }}
                className="px-6 py-3 bg-white border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
              >
                Reset Module
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

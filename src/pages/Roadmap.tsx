import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, BookOpen, ExternalLink, CheckCircle, Target, TrendingUp, DollarSign } from 'lucide-react';
import { useCareer } from '../context/CareerContext';

const Roadmap: React.FC = () => {
  const { careerId } = useParams<{ careerId: string }>();
  const { getCareerById } = useCareer();
  
  const career = careerId ? getCareerById(careerId) : null;

  if (!career) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Career Not Found</h1>
          <Link to="/career-paths" className="text-blue-600 hover:text-blue-700">
            ← Back to Career Paths
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Back Button */}
      <Link
        to="/career-paths"
        className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Career Paths
      </Link>

      {/* Career Overview */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{career.title}</h1>
          <p className="text-lg text-gray-600 mb-4">{career.description}</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center">
              <DollarSign className="h-5 w-5 text-green-600 mr-2" />
              <div>
                <div className="text-sm font-medium text-gray-700">Average Salary</div>
                <div className="text-gray-600">{career.averageSalary}</div>
              </div>
            </div>
            <div className="flex items-center">
              <TrendingUp className="h-5 w-5 text-blue-600 mr-2" />
              <div>
                <div className="text-sm font-medium text-gray-700">Growth Rate</div>
                <div className="text-gray-600">{career.growthRate}</div>
              </div>
            </div>
            <div className="flex items-center">
              <Target className="h-5 w-5 text-purple-600 mr-2" />
              <div>
                <div className="text-sm font-medium text-gray-700">Job Outlook</div>
                <div className="text-gray-600">{career.jobOutlook}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Required Skills */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Required Skills</h3>
          <div className="flex flex-wrap gap-2">
            {career.requiredSkills.map(skill => (
              <span
                key={skill}
                className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Career Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Education Level</h4>
            <p className="text-gray-600 text-sm">{career.educationLevel}</p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Work Environment</h4>
            <p className="text-gray-600 text-sm">{career.workEnvironment}</p>
          </div>
        </div>
      </div>

      {/* Career Roadmap */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center mb-6">
          <Target className="h-6 w-6 text-blue-600 mr-3" />
          <h2 className="text-2xl font-bold text-gray-900">Career Roadmap</h2>
        </div>

        <div className="space-y-6">
          {career.roadmap.map((step, index) => (
            <div key={step.id} className="relative">
              {/* Timeline Line */}
              {index < career.roadmap.length - 1 && (
                <div className="absolute left-6 top-12 w-0.5 h-16 bg-gray-300"></div>
              )}
              
              <div className="flex items-start space-x-4">
                {/* Step Number */}
                <div className="flex-shrink-0 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">{index + 1}</span>
                </div>

                {/* Step Content */}
                <div className="flex-1 bg-gray-50 rounded-lg p-6">
                  <div className="mb-4">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-gray-600 mb-2">{step.description}</p>
                    <div className="flex items-center text-sm text-gray-500">
                      <Clock className="h-4 w-4 mr-1" />
                      {step.duration}
                    </div>
                  </div>

                  {/* Skills to Learn */}
                  {step.skills.length > 0 && (
                    <div className="mb-4">
                      <h4 className="font-medium text-gray-900 mb-2">Skills to Learn:</h4>
                      <div className="flex flex-wrap gap-2">
                        {step.skills.map(skill => (
                          <span
                            key={skill}
                            className="bg-white text-gray-700 px-2 py-1 rounded border text-sm"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Resources */}
                  {step.resources.length > 0 && (
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Recommended Resources:</h4>
                      <div className="space-y-2">
                        {step.resources.map((resource, resourceIndex) => (
                          <div
                            key={resourceIndex}
                            className="flex items-center justify-between p-3 bg-white rounded border"
                          >
                            <div className="flex items-center space-x-3">
                              <BookOpen className="h-4 w-4 text-blue-600" />
                              <div>
                                <div className="font-medium text-gray-900 text-sm">
                                  {resource.title}
                                </div>
                                <div className="text-xs text-gray-500">
                                  {resource.provider} • {resource.free ? 'Free' : 'Paid'}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              {resource.free && (
                                <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">
                                  Free
                                </span>
                              )}
                              <a
                                href={resource.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-600 hover:text-blue-700"
                              >
                                <ExternalLink className="h-4 w-4" />
                              </a>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-8 p-6 bg-blue-50 rounded-lg">
          <div className="text-center">
            <CheckCircle className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Ready to Start Your Journey?</h3>
            <p className="text-gray-600 mb-4">
              Begin with the recommended courses and resources to build your skills.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to="/courses"
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Find Courses
              </Link>
              <Link
                to="/mentors"
                className="border border-blue-600 text-blue-600 px-6 py-2 rounded-lg hover:bg-blue-50 transition-colors"
              >
                Connect with Mentors
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Roadmap;
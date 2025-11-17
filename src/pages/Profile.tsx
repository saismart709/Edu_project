import React, { useState } from 'react';
import { User, Edit3, Save, X, MapPin, Calendar, GraduationCap, Languages } from 'lucide-react';
import { useUser } from '../context/UserContext';

const Profile: React.FC = () => {
  const { user, updateUser } = useUser();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    age: user?.age || '',
    education: user?.education || '',
    location: user?.location || '',
    interests: user?.interests || [],
    preferredLanguage: user?.preferredLanguage || 'english'
  });

  const languages = [
    { code: 'english', name: 'English' },
    { code: 'hindi', name: 'Hindi' },
    { code: 'telugu', name: 'Telugu' },
    { code: 'tamil', name: 'Tamil' },
    { code: 'bengali', name: 'Bengali' },
    { code: 'gujarati', name: 'Gujarati' },
    { code: 'kannada', name: 'Kannada' },
    { code: 'malayalam', name: 'Malayalam' },
    { code: 'marathi', name: 'Marathi' },
    { code: 'punjabi', name: 'Punjabi' }
  ];

  const interestOptions = [
    'Technology & Programming',
    'Healthcare & Medicine',
    'Business & Finance',
    'Creative Arts & Design',
    'Science & Research',
    'Education & Teaching',
    'Engineering',
    'Social Work',
    'Sports & Fitness',
    'Agriculture',
    'Environmental Science',
    'Media & Communication'
  ];

  const handleSave = () => {
    // Ensure age is a number or undefined before updating
    const updatedFormData = {
      ...formData,
      age:
        formData.age === '' || formData.age === undefined
          ? undefined
          : typeof formData.age === 'string'
            ? Number(formData.age)
            : formData.age
    };
    updateUser(updatedFormData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name || '',
      age: user?.age || '',
      education: user?.education || '',
      location: user?.location || '',
      interests: user?.interests || [],
      preferredLanguage: user?.preferredLanguage || 'english'
    });
    setIsEditing(false);
  };

  const handleInterestChange = (interest: string) => {
    const newInterests = formData.interests.includes(interest)
      ? formData.interests.filter(i => i !== interest)
      : [...formData.interests, interest];
    setFormData({ ...formData, interests: newInterests });
  };

  const getAssessmentScoreColor = (score: number) => {
    if (score >= 4) return 'text-green-600';
    if (score >= 3) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreWidth = (score: number) => {
    return `${(score / 5) * 100}%`;
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Profile Header */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center space-x-4">
            <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center">
              <User className="h-10 w-10 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {user?.name || 'Welcome to EduVerse'}
              </h1>
              <p className="text-gray-600">
                {user?.location && `${user.location} • `}
                Student exploring career opportunities
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Edit3 className="h-4 w-4 mr-2" />
            Edit Profile
          </button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">
              {user?.completedAssessment ? '1' : '0'}
            </div>
            <div className="text-sm text-gray-600">Assessment Completed</div>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="text-2xl font-bold text-green-600">
              {user?.enrolledCourses?.length || 0}
            </div>
            <div className="text-sm text-gray-600">Courses Enrolled</div>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <div className="text-2xl font-bold text-purple-600">
              {user?.completedSkills?.length || 0}
            </div>
            <div className="text-sm text-gray-600">Skills Completed</div>
          </div>
          <div className="text-center p-4 bg-orange-50 rounded-lg">
            <div className="text-2xl font-bold text-orange-600">
              {user?.interests?.length || 0}
            </div>
            <div className="text-sm text-gray-600">Interest Areas</div>
          </div>
        </div>
      </div>

      {/* Profile Form */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Personal Information</h2>
          {isEditing && (
            <div className="flex space-x-2">
              <button
                onClick={handleSave}
                className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <Save className="h-4 w-4 mr-2" />
                Save
              </button>
              <button
                onClick={handleCancel}
                className="flex items-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
              >
                <X className="h-4 w-4 mr-2" />
                Cancel
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
            {isEditing ? (
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter your full name"
              />
            ) : (
              <div className="flex items-center py-2 px-3 bg-gray-50 rounded-lg">
                <User className="h-4 w-4 mr-2 text-gray-500" />
                {user?.name || 'Not provided'}
              </div>
            )}
          </div>

          {/* Age */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
            {isEditing ? (
              <input
                type="number"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) || '' })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter your age"
                min="13"
                max="100"
              />
            ) : (
              <div className="flex items-center py-2 px-3 bg-gray-50 rounded-lg">
                <Calendar className="h-4 w-4 mr-2 text-gray-500" />
                {user?.age ? `${user.age} years` : 'Not provided'}
              </div>
            )}
          </div>

          {/* Education */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Education Level</label>
            {isEditing ? (
              <select
                value={formData.education}
                onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select education level</option>
                <option value="10th Class">10th Class</option>
                <option value="12th Class">12th Class</option>
                <option value="Diploma">Diploma</option>
                <option value="Bachelor's Degree">Bachelor's Degree</option>
                <option value="Master's Degree">Master's Degree</option>
                <option value="PhD">PhD</option>
              </select>
            ) : (
              <div className="flex items-center py-2 px-3 bg-gray-50 rounded-lg">
                <GraduationCap className="h-4 w-4 mr-2 text-gray-500" />
                {user?.education || 'Not provided'}
              </div>
            )}
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
            {isEditing ? (
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter your location (city, state)"
              />
            ) : (
              <div className="flex items-center py-2 px-3 bg-gray-50 rounded-lg">
                <MapPin className="h-4 w-4 mr-2 text-gray-500" />
                {user?.location || 'Not provided'}
              </div>
            )}
          </div>

          {/* Preferred Language */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Language</label>
            {isEditing ? (
              <select
                value={formData.preferredLanguage}
                onChange={(e) => setFormData({ ...formData, preferredLanguage: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {languages.map(lang => (
                  <option key={lang.code} value={lang.code}>{lang.name}</option>
                ))}
              </select>
            ) : (
              <div className="flex items-center py-2 px-3 bg-gray-50 rounded-lg">
                <Languages className="h-4 w-4 mr-2 text-gray-500" />
                {languages.find(lang => lang.code === user?.preferredLanguage)?.name || 'English'}
              </div>
            )}
          </div>

          {/* Interests */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">Areas of Interest</label>
            {isEditing ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 p-3 border border-gray-300 rounded-lg max-h-40 overflow-y-auto">
                {interestOptions.map(interest => (
                  <label key={interest} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={formData.interests.includes(interest)}
                      onChange={() => handleInterestChange(interest)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 mr-2"
                    />
                    <span className="text-sm text-gray-700">{interest}</span>
                  </label>
                ))}
              </div>
            ) : (
              <div className="p-3 bg-gray-50 rounded-lg">
                {user?.interests && user.interests.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {user.interests.map(interest => (
                      <span
                        key={interest}
                        className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-sm"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                ) : (
                  <span className="text-gray-500">No interests selected</span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Assessment Results */}
      {user?.assessmentScore && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Assessment Results</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Object.entries({
              'Analytical Skills': user.assessmentScore.analyticalSkills,
              'Creative Skills': user.assessmentScore.creativeSkills,
              'Technical Skills': user.assessmentScore.technicalSkills,
              'Communication Skills': user.assessmentScore.communicationSkills,
              'Leadership Skills': user.assessmentScore.leadershipSkills
            }).map(([skill, score]) => (
              <div key={skill} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-gray-700">{skill}</span>
                  <span className={`font-bold ${getAssessmentScoreColor(score)}`}>
                    {score.toFixed(1)}/5.0
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      score >= 4 ? 'bg-green-500' : score >= 3 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: getScoreWidth(score) }}
                  />
                </div>
              </div>
            ))}
          </div>

          {user.assessmentScore.recommendedCareers.length > 0 && (
            <div className="mt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recommended Career Paths</h3>
              <div className="flex flex-wrap gap-2">
                {user.assessmentScore.recommendedCareers.map(career => (
                  <span
                    key={career}
                    className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {career.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Profile;
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface UserProfile {
  id: string;
  name: string;
  age: number;
  education: string;
  location: string;
  interests: string[];
  preferredLanguage: string;
  completedAssessment: boolean;
  assessmentScore?: AssessmentResult;
  enrolledCourses: string[];
  completedSkills: string[];
}

interface AssessmentResult {
  analyticalSkills: number;
  creativeSkills: number;
  technicalSkills: number;
  communicationSkills: number;
  leadershipSkills: number;
  interests: string[];
  recommendedCareers: string[];
}

interface UserContextType {
  user: UserProfile | null;
  updateUser: (updates: Partial<UserProfile>) => void;
  completeAssessment: (result: AssessmentResult) => void;
  enrollInCourse: (courseId: string) => void;
  completeSkill: (skillId: string) => void;
  resetSkill: (skillId: string) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

interface UserProviderProps {
  children: ReactNode;
}

export const UserProvider: React.FC<UserProviderProps> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    const savedUser = localStorage.getItem('eduverse_user');
    return savedUser ? JSON.parse(savedUser) : {
      id: 'user_' + Date.now(),
      name: '',
      age: 0,
      education: '',
      location: '',
      interests: [],
      preferredLanguage: 'english',
      completedAssessment: false,
      enrolledCourses: [],
      completedSkills: []
    };
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('eduverse_user', JSON.stringify(user));
    }
  }, [user]);

  const updateUser = (updates: Partial<UserProfile>) => {
    setUser(prev => prev ? { ...prev, ...updates } : null);
  };

  const completeAssessment = (result: AssessmentResult) => {
    setUser(prev => prev ? {
      ...prev,
      completedAssessment: true,
      assessmentScore: result
    } : null);
  };

  const enrollInCourse = (courseId: string) => {
    setUser(prev => prev ? {
      ...prev,
      enrolledCourses: [...prev.enrolledCourses, courseId]
    } : null);
  };

  const completeSkill = (skillId: string) => {
    setUser(prev => prev && !prev.completedSkills.includes(skillId) ? {
      ...prev,
      completedSkills: [...prev.completedSkills, skillId]
    } : prev);
  };

  const resetSkill = (skillId: string) => {
    setUser(prev => prev ? {
      ...prev,
      completedSkills: prev.completedSkills.filter(id => id !== skillId)
    } : null);
  };

  return (
    <UserContext.Provider value={{
      user,
      updateUser,
      completeAssessment,
      enrollInCourse,
      completeSkill,
      resetSkill
    }}>
      {children}
    </UserContext.Provider>
  );
};
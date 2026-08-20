import React, { createContext, useContext, ReactNode } from 'react';

export interface Career {
  id: string;
  title: string;
  description: string;
  category: string;
  averageSalary: string;
  growthRate: string;
  requiredSkills: string[];
  educationLevel: string;
  workEnvironment: string;
  jobOutlook: string;
  relatedCareers: string[];
  roadmap: RoadmapStep[];
}

export interface RoadmapStep {
  id: string;
  title: string;
  description: string;
  duration: string;
  skills: string[];
  resources: Resource[];
  prerequisites?: string[];
}

export interface Resource {
  title: string;
  type: 'course' | 'book' | 'website' | 'certification';
  url: string;
  free: boolean;
  provider: string;
}

export interface Course {
  id: string;
  title: string;
  provider: string;
  description: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  rating: number;
  price: number;
  free: boolean;
  skills: string[];
  language: string;
  certificateAvailable: boolean;
  url: string;
}

export interface Scholarship {
  id: string;
  title: string;
  provider: string;
  description: string;
  amount: string;
  eligibility: string[];
  deadline: string;
  category: string;
  applicationUrl: string;
  requirements: string[];
}

interface CareerContextType {
  careers: Career[];
  courses: Course[];
  scholarships: Scholarship[];
  getCareerById: (id: string) => Career | undefined;
  getCoursesBySkill: (skill: string) => Course[];
  getScholarshipsByCategory: (category: string) => Scholarship[];
}

const CareerContext = createContext<CareerContextType | undefined>(undefined);

export const useCareer = () => {
  const context = useContext(CareerContext);
  if (!context) {
    throw new Error('useCareer must be used within a CareerProvider');
  }
  return context;
};

// Sample data - In a real app, this would come from an API
const careers: Career[] = [
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    description: 'Analyze complex data to help organizations make informed decisions using statistics, machine learning, and programming.',
    category: 'Technology',
    averageSalary: '₹8-25 LPA',
    growthRate: '22% (Much faster than average)',
    requiredSkills: ['Python', 'Statistics', 'Machine Learning', 'SQL', 'Data Visualization'],
    educationLevel: "Bachelor's in Computer Science, Statistics, or related field",
    workEnvironment: 'Office, Remote, or Hybrid',
    jobOutlook: 'Excellent - High demand across industries',
    relatedCareers: ['Data Analyst', 'Machine Learning Engineer', 'Research Scientist'],
    roadmap: [
      {
        id: 'step1',
        title: 'Foundation Building (Months 1-3)',
        description: 'Learn programming basics and statistics',
        duration: '3 months',
        skills: ['Python Basics', 'Statistics Fundamentals', 'Excel'],
        resources: [
          { title: 'Python for Everybody', type: 'course', url: 'https://coursera.org', free: true, provider: 'Coursera' },
          { title: 'Introduction to Statistics', type: 'course', url: 'https://khanacademy.org', free: true, provider: 'Khan Academy' }
        ]
      },
      {
        id: 'step2',
        title: 'Data Analysis Skills (Months 4-8)',
        description: 'Master data manipulation and visualization',
        duration: '5 months',
        skills: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'SQL'],
        resources: [
          { title: 'Data Analysis with Python', type: 'course', url: 'https://freecodecamp.org', free: true, provider: 'FreeCodeCamp' }
        ],
        prerequisites: ['step1']
      }
    ]
  },
  {
    id: 'cybersecurity-specialist',
    title: 'Cybersecurity Specialist',
    description: 'Protect organizations from digital threats and ensure information security.',
    category: 'Technology',
    averageSalary: '₹6-20 LPA',
    growthRate: '33% (Much faster than average)',
    requiredSkills: ['Network Security', 'Ethical Hacking', 'Risk Assessment', 'Incident Response'],
    educationLevel: "Bachelor's in Computer Science or IT",
    workEnvironment: 'Office, Remote, or Hybrid',
    jobOutlook: 'Excellent - Critical need in digital economy',
    relatedCareers: ['Ethical Hacker', 'Security Analyst', 'IT Security Manager'],
    roadmap: [
      {
        id: 'step1',
        title: 'IT Fundamentals (Months 1-2)',
        description: 'Build basic IT and networking knowledge',
        duration: '2 months',
        skills: ['Networking Basics', 'Operating Systems', 'IT Fundamentals'],
        resources: [
          { title: 'CompTIA IT Fundamentals', type: 'course', url: 'https://comptia.org', free: false, provider: 'CompTIA' }
        ]
      }
    ]
  },
  {
    id: 'game-developer',
    title: 'Game Developer',
    description: 'Create engaging video games for various platforms using programming and design skills.',
    category: 'Technology',
    averageSalary: '₹4-15 LPA',
    growthRate: '8% (Faster than average)',
    requiredSkills: ['C#', 'Unity', 'Game Design', 'Problem Solving', '3D Modeling'],
    educationLevel: "Bachelor's in Computer Science or Game Development",
    workEnvironment: 'Studio, Office, or Remote',
    jobOutlook: 'Good - Growing gaming industry in India',
    relatedCareers: ['Game Designer', '3D Artist', 'Mobile App Developer'],
    roadmap: [
      {
        id: 'step1',
        title: 'Programming Basics (Months 1-3)',
        description: 'Learn programming fundamentals',
        duration: '3 months',
        skills: ['C# Basics', 'Object-Oriented Programming'],
        resources: [
          { title: 'C# Programming Course', type: 'course', url: 'https://microsoft.com', free: true, provider: 'Microsoft Learn' }
        ]
      }
    ]
  }
];

const courses: Course[] = [
  {
    id: 'python-basics',
    title: 'Python for Beginners',
    provider: 'Coursera',
    description: 'Learn Python programming from scratch with hands-on projects.',
    duration: '6 weeks',
    level: 'Beginner',
    rating: 4.8,
    price: 0,
    free: true,
    skills: ['Python', 'Programming Basics'],
    language: 'English',
    certificateAvailable: true,
    url: 'https://www.coursera.org/specializations/python'
  },
  {
    id: 'data-science-intro',
    title: 'Introduction to Data Science',
    provider: 'edX',
    description: 'Comprehensive introduction to data science concepts and tools.',
    duration: '8 weeks',
    level: 'Beginner',
    rating: 4.6,
    price: 2999,
    free: false,
    skills: ['Data Science', 'Statistics', 'Python'],
    language: 'English',
    certificateAvailable: true,
    url: 'https://edx.org/data-science-intro'
  }
];

const scholarships: Scholarship[] = [
  {
    id: 'merit-tech-scholarship',
    title: 'Merit-cum-Means Scholarship for Technical Education',
    provider: 'Government of India',
    description: 'Scholarship for economically weaker sections pursuing technical education.',
    amount: '₹20,000 - ₹50,000 per year',
    eligibility: ['Annual family income < ₹2.5 lakh', 'Pursuing technical course', 'Indian citizen'],
    deadline: 'October 31, 2024',
    category: 'Government',
    applicationUrl: 'https://scholarships.gov.in',
    requirements: ['Income certificate', 'Academic transcripts', 'Caste certificate (if applicable)']
  },
  {
    id: 'inspire-fellowship',
    title: 'INSPIRE Fellowship for Research',
    provider: 'Department of Science & Technology',
    description: 'Fellowship for research in basic and applied sciences.',
    amount: '₹80,000 per year',
    eligibility: ['Master\'s degree in Science/Engineering', 'Age < 27 years', 'GATE/NET qualified'],
    deadline: 'June 30, 2024',
    category: 'Research',
    applicationUrl: 'https://inspire-dst.gov.in',
    requirements: ['Academic records', 'Research proposal', 'Recommendation letters']
  }
];

interface CareerProviderProps {
  children: ReactNode;
}

export const CareerProvider: React.FC<CareerProviderProps> = ({ children }) => {
  const getCareerById = (id: string): Career | undefined => {
    return careers.find(career => career.id === id);
  };

  const getCoursesBySkill = (skill: string): Course[] => {
    return courses.filter(course => 
      course.skills.some(courseSkill => 
        courseSkill.toLowerCase().includes(skill.toLowerCase())
      )
    );
  };

  const getScholarshipsByCategory = (category: string): Scholarship[] => {
    return scholarships.filter(scholarship => 
      scholarship.category.toLowerCase() === category.toLowerCase()
    );
  };

  return (
    <CareerContext.Provider value={{
      careers,
      courses,
      scholarships,
      getCareerById,
      getCoursesBySkill,
      getScholarshipsByCategory
    }}>
      {children}
    </CareerContext.Provider>
  );
};
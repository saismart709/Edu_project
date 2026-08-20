import React, { useState, useEffect } from 'react';
import {
  Play, CheckCircle, Clock, Award, Target,
  HelpCircle, RotateCcw, Trophy, BookOpen, Dumbbell, Loader,
} from 'lucide-react';
import { useUser } from '../context/UserContext';
import { generateAIQuiz, AIQuizQuestion } from '../services/aiService';

// ─────────────────────────────── Types ──────────────────────────────────────

interface ReadingSection {
  heading: string;
  body: string;
  bullets?: string[];
}

interface ExerciseTask {
  id: number;
  instruction: string;
}

interface ExerciseData {
  intro: string;
  tasks: ExerciseTask[];
  tip?: string;
}

interface QuizOption { label: string; text: string; }
interface QuizQuestion {
  id: number;
  question: string;
  options: QuizOption[];
  correctAnswer: string;
  explanation: string;
}

interface SkillModule {
  id: string;
  title: string;
  description: string;
  duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  category: string;
  lessons: Lesson[];
}

interface Lesson {
  id: string;
  title: string;
  type: 'video' | 'reading' | 'quiz' | 'exercise';
  duration: string;
  videoUrl?: string;
  readingContent?: ReadingSection[];
  exerciseContent?: ExerciseData;
}

// ─────────────────────────── Reading Content ────────────────────────────────

const typesOfDataReading: ReadingSection[] = [
  {
    heading: '📊 What is Data?',
    body: 'Data is raw information collected for analysis and decision-making. In data analysis, understanding the type of data you are working with determines which tools and techniques to apply.',
  },
  {
    heading: '🔵 Qualitative vs. Quantitative Data',
    body: 'These are the two broadest categories of data:',
    bullets: [
      'Qualitative (Categorical): Describes qualities or characteristics. Example: colors, names, categories.',
      'Quantitative (Numerical): Represents measurable amounts. Example: height, salary, temperature.',
    ],
  },
  {
    heading: '📐 The 4 Levels of Measurement',
    body: 'Every dataset falls into one of these four levels, from least to most information-rich:',
    bullets: [
      'Nominal: Categories with no natural order. (e.g., gender, country)',
      'Ordinal: Categories with a meaningful order but unequal gaps. (e.g., satisfaction ratings)',
      'Interval: Ordered with equal gaps but no true zero. (e.g., temperature in °C)',
      'Ratio: Ordered, equal gaps, and a true zero. (e.g., age, weight, income)',
    ],
  },
  {
    heading: '🗂️ Structured vs. Unstructured Data',
    body: 'Structured data fits neatly into rows and columns (like a spreadsheet or database). Unstructured data has no predefined format — examples include emails, images, and social media posts. Most modern data analysis tools handle both types.',
  },
];

const colorTheoryReading: ReadingSection[] = [
  {
    heading: '🎨 The Color Wheel',
    body: 'The color wheel is the foundation of color theory. It organizes colors in a circle to show relationships between them:',
    bullets: [
      'Primary colors: Red, Blue, Yellow — they cannot be made by mixing other colors.',
      'Secondary colors: Orange, Green, Violet — made by mixing two primary colors.',
      'Tertiary colors: Made by mixing a primary and a neighboring secondary (e.g., red-orange).',
    ],
  },
  {
    heading: '🔗 Color Harmony Schemes',
    body: 'Choosing the right color combination creates visual harmony in your designs:',
    bullets: [
      'Complementary: Colors opposite on the wheel (e.g., blue & orange). High contrast, vibrant.',
      'Analogous: Colors next to each other (e.g., blue, blue-green, green). Calm and cohesive.',
      'Triadic: Three equally spaced colors. Balanced yet colorful.',
      'Monochromatic: Different shades of the same color. Clean and elegant.',
    ],
  },
  {
    heading: '🧠 Color Psychology',
    body: 'Colors trigger emotional responses and influence user behavior in UI design:',
    bullets: [
      'Red: Energy, urgency, passion (used in CTAs and sale banners)',
      'Blue: Trust, calm, reliability (used by banks and tech companies)',
      'Green: Growth, health, success (used in finance and nature brands)',
      'Yellow: Optimism, warmth (used cautiously — hard to read at small sizes)',
      'Purple: Creativity, luxury (used in beauty and premium brands)',
    ],
  },
  {
    heading: '♿ Accessibility & Contrast',
    body: 'Good UI design ensures sufficient contrast between text and background so all users — including those with visual impairments — can read your content. The WCAG standard requires a contrast ratio of at least 4.5:1 for normal text.',
  },
];

const writtenCommReading: ReadingSection[] = [
  {
    heading: '✉️ The 7 Cs of Effective Communication',
    body: 'Professional written communication follows seven key principles:',
    bullets: [
      'Clear: Use simple, direct language. Avoid ambiguity.',
      'Concise: Get to the point. Remove unnecessary words.',
      'Concrete: Use specific facts, figures, and examples.',
      'Correct: Ensure grammar, spelling, and facts are accurate.',
      'Coherent: Ideas should flow logically from one to the next.',
      'Complete: Include all necessary information the reader needs.',
      'Courteous: Maintain a respectful and professional tone.',
    ],
  },
  {
    heading: '📧 Professional Email Structure',
    body: 'A well-structured email has these key components:',
    bullets: [
      'Subject Line: Specific and descriptive (e.g., "Project Update — Q3 Report Ready")',
      'Greeting: Use the recipient\'s name (e.g., "Hi Sarah," or "Dear Mr. Patel,")',
      'Opening line: State the purpose immediately.',
      'Body: One idea per paragraph. Use bullet points for lists.',
      'Call to Action: Tell them exactly what you need (e.g., "Please review by Friday").',
      'Closing: "Best regards," or "Thanks," followed by your name.',
    ],
  },
  {
    heading: '🗣️ Active vs. Passive Voice',
    body: 'Active voice makes your writing clearer and more direct. Prefer active voice in professional writing:',
    bullets: [
      'Passive: "The report was submitted by the team." (wordy)',
      'Active: "The team submitted the report." (clear and direct)',
    ],
  },
  {
    heading: '🔍 Proofreading Strategies',
    body: 'Always review your writing before sending:',
    bullets: [
      'Read your text aloud — your ear catches what your eye misses.',
      'Use spell-check, but don\'t rely on it alone (it misses context errors).',
      'Wait 10 minutes before sending important emails, then re-read.',
      'Ask a colleague to review critical documents.',
    ],
  },
];

const strategicPlanningReading: ReadingSection[] = [
  {
    heading: '🎯 What is Strategic Planning?',
    body: 'Strategic planning is the process by which an organization defines its direction and makes decisions to allocate resources to pursue that direction. It bridges the gap between where you are today and where you want to be.',
  },
  {
    heading: '📋 SWOT Analysis',
    body: 'SWOT is the most widely used strategic planning framework. It examines four factors:',
    bullets: [
      'Strengths: Internal advantages your organization has (e.g., talented team, strong brand)',
      'Weaknesses: Internal limitations to address (e.g., limited budget, outdated technology)',
      'Opportunities: External factors you can capitalize on (e.g., growing market, new tech)',
      'Threats: External risks to manage (e.g., competitors, economic downturns)',
    ],
  },
  {
    heading: '🏆 Setting SMART Goals',
    body: 'Every strategic objective should be SMART:',
    bullets: [
      'Specific: Clearly define what you want to achieve.',
      'Measurable: Attach a number or metric to track progress.',
      'Achievable: Realistic given your current resources.',
      'Relevant: Aligned with the broader organizational mission.',
      'Time-bound: Set a deadline (e.g., "by Q4 2025").',
    ],
  },
  {
    heading: '⚙️ Strategy Execution',
    body: 'A great strategy without execution is just a wish. Execution requires clear ownership (who is responsible?), regular progress reviews, and the ability to adapt when circumstances change. The best organizations treat strategy as a living document, not a one-time event.',
  },
];

const marketResearchReading: ReadingSection[] = [
  {
    heading: '🔍 Why Market Research Matters',
    body: 'Before building any product or business, you must understand your customers, their problems, and the competitive landscape. Market research reduces risk by replacing assumptions with real data.',
  },
  {
    heading: '📋 Primary vs. Secondary Research',
    body: 'There are two main types of market research:',
    bullets: [
      'Primary Research: You collect new data yourself. Methods include surveys, interviews, focus groups, and observations.',
      'Secondary Research: You analyze existing data. Sources include industry reports, government statistics, competitor websites, and academic studies.',
      'Best practice: Start with secondary research (free and fast), then validate with primary research.',
    ],
  },
  {
    heading: '👥 Identifying Your Target Market',
    body: 'Segment your potential customers using these lenses:',
    bullets: [
      'Demographics: Age, gender, income, education, location.',
      'Psychographics: Values, lifestyle, interests, attitudes.',
      'Behavioral: Purchase habits, brand loyalty, usage frequency.',
      'Pain Points: What problem are they struggling with that you solve?',
    ],
  },
  {
    heading: '🏆 Competitive Analysis',
    body: 'Study your competitors to find gaps you can fill:',
    bullets: [
      'List your top 3–5 direct competitors.',
      'Identify their pricing, product features, and marketing channels.',
      'Read their customer reviews — complaints reveal your opportunity.',
      'Find the gap: What do customers want that competitors aren\'t providing?',
    ],
  },
];

// ─────────────────────────── Exercise Content ───────────────────────────────

const dataExercise: ExerciseData = {
  intro: 'Apply what you learned about data analysis using a simple dataset. You only need Google Sheets or Excel — no coding required!',
  tasks: [
    { id: 1, instruction: 'Open Google Sheets or Excel and create a table with 3 columns: Student Name, Test Score (out of 100), Grade (A/B/C/D/F). Enter data for 8 students.' },
    { id: 2, instruction: 'Calculate the Mean (average) score using =AVERAGE() formula.' },
    { id: 3, instruction: 'Find the Median score using =MEDIAN() formula.' },
    { id: 4, instruction: 'Identify any outliers — scores that are more than 20 points away from the average.' },
    { id: 5, instruction: 'Create a bar chart showing all student scores. Label the axes.' },
    { id: 6, instruction: 'Write 2 sentences interpreting what the data tells you about the class performance.' },
  ],
  tip: 'Start with 8 students and sample scores like: 78, 92, 55, 88, 72, 95, 61, 84.',
};

const designExercise: ExerciseData = {
  intro: 'Pick a mobile app you use daily and complete this design challenge. Focus on thinking like a designer — there are no wrong answers!',
  tasks: [
    { id: 1, instruction: 'Choose a real mobile app (e.g., Swiggy, Instagram, Google Maps). Write down its name and primary purpose.' },
    { id: 2, instruction: 'Identify 3 UI elements that work well. For each, write one sentence explaining why it is effective.' },
    { id: 3, instruction: 'Identify 2 UI elements that could be improved. Describe the problem and your suggested fix.' },
    { id: 4, instruction: 'Using paper or a free tool like Figma or Canva, sketch a rough redesign of the app\'s home screen.' },
    { id: 5, instruction: 'Choose a 3-color palette for the app. Use coolors.co or Adobe Color to pick harmonious colors.' },
    { id: 6, instruction: 'Select 2 Google Fonts that match the app\'s personality — one for headings, one for body text. Justify your choice.' },
  ],
  tip: 'Use Google Fonts (fonts.google.com) and Coolors (coolors.co) — both are free and instant to use.',
};

const communicationExercise: ExerciseData = {
  intro: 'Communication skills improve with deliberate practice. Complete these realistic scenarios to build your professional communication muscle.',
  tasks: [
    { id: 1, instruction: 'Rewrite this email using the 7 Cs: "Hey, so the thing is the report isnt done yet because stuff came up. Can u give me more time maybe?"' },
    { id: 2, instruction: 'Write a 3-sentence professional email requesting a meeting with your manager to discuss a project update.' },
    { id: 3, instruction: 'Practice Scenario: A teammate missed a project deadline. Write the opening 2 sentences of a constructive conversation with them.' },
    { id: 4, instruction: 'Record a 60-second audio introduction of yourself (name, background, one goal). Listen back and note one thing to improve.' },
    { id: 5, instruction: 'Write an "elevator pitch" about a project you are working on or a skill you want to showcase. Keep it under 50 words.' },
  ],
  tip: 'For the email rewrite task, focus on making it specific, polite, and professional — imagine your manager\'s manager will also read it.',
};

const businessExercise: ExerciseData = {
  intro: 'Apply strategic thinking to a real-world business case. This exercise builds the analytical mindset used by managers and consultants.',
  tasks: [
    { id: 1, instruction: 'Research Apple\'s turnaround in 1997–2001 when Steve Jobs returned as CEO. (A 5-minute Google search is enough.)' },
    { id: 2, instruction: 'List 3 major problems Apple faced when Jobs returned (e.g., product line, finances, market position).' },
    { id: 3, instruction: 'Identify 3 key strategic decisions Jobs made in the first 2 years. How did each address a specific problem?' },
    { id: 4, instruction: 'Do a mini SWOT analysis of Apple in 1997 — list at least 2 items in each quadrant.' },
    { id: 5, instruction: 'Write a 100-word summary: "What can modern businesses learn from Apple\'s comeback?" Focus on one key lesson.' },
  ],
  tip: 'Good sources: Harvard Business Review, Forbes, or simply searching "Apple 1997 turnaround Steve Jobs strategy".',
};

const entrepreneurExercise: ExerciseData = {
  intro: 'Create the first draft of a Business Plan for a real or fictional business idea. This is how every startup begins!',
  tasks: [
    { id: 1, instruction: 'Choose a business idea. It can be fictional! Write its name and one-sentence description.' },
    { id: 2, instruction: 'Write your Value Proposition: "We help [target customer] who want to [goal] by providing [solution] unlike [alternative]."' },
    { id: 3, instruction: 'Identify 3 customer segments who would buy your product/service. Describe each in 1 sentence.' },
    { id: 4, instruction: 'List 3 direct competitors and for each write one advantage your business has over them.' },
    { id: 5, instruction: 'Draft a Revenue Model: How does your business make money? (Subscription, one-time purchase, freemium, ads, etc.)' },
    { id: 6, instruction: 'Set 2 SMART goals for your first 6 months of operation.' },
  ],
  tip: 'Use the Business Model Canvas as a visual guide — Google it for a free template you can fill in digitally.',
};

const managementExercise: ExerciseData = {
  intro: 'Analyze a management challenge and apply the principles you have studied. This mirrors real situations managers face every day.',
  tasks: [
    { id: 1, instruction: 'Describe a team management scenario: "Your 5-person team is consistently missing weekly deadlines. Morale is low." Identify the root cause (could be multiple).' },
    { id: 2, instruction: 'Apply Henri Fayol\'s 5 functions of management (Plan, Organize, Command, Coordinate, Control) — describe one concrete action for each to resolve the situation.' },
    { id: 3, instruction: 'Write a SMART goal for this team for the next 30 days that addresses the deadline issue.' },
    { id: 4, instruction: 'Draft an agenda for a 15-minute team meeting to address the issue constructively without blaming individuals.' },
    { id: 5, instruction: 'Identify one leadership style (Transformational, Servant, Democratic, Autocratic) that fits this situation best and explain why.' },
  ],
  tip: 'Remember: great managers ask "Why is this happening?" before jumping to "What should I do?"',
};

// ─────────────────────────── Quiz Questions ──────────────────────────────────

const pythonQuizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: 'Which of the following is the correct way to declare a variable in Python?',
    options: [
      { label: 'A', text: 'int x = 5' },
      { label: 'B', text: 'x = 5' },
      { label: 'C', text: 'var x = 5' },
      { label: 'D', text: 'declare x = 5' },
    ],
    correctAnswer: 'B',
    explanation: 'Python uses dynamic typing. You simply assign a value with = and Python infers the type automatically — no keyword like int or var is needed.',
  },
  {
    id: 2,
    question: 'What is the output of: print(type(3.14))?',
    options: [
      { label: 'A', text: "<class 'int'>" },
      { label: 'B', text: "<class 'str'>" },
      { label: 'C', text: "<class 'float'>" },
      { label: 'D', text: "<class 'double'>" },
    ],
    correctAnswer: 'C',
    explanation: "3.14 is a floating-point number, so type() returns <class 'float'>. Python does not have a double type.",
  },
  {
    id: 3,
    question: 'Which data type is used to store a sequence of characters in Python?',
    options: [
      { label: 'A', text: 'char' },
      { label: 'B', text: 'list' },
      { label: 'C', text: 'str' },
      { label: 'D', text: 'text' },
    ],
    correctAnswer: 'C',
    explanation: "Python uses the str (string) type to store sequences of characters, created with single or double quotes.",
  },
  {
    id: 4,
    question: 'What will `print(10 // 3)` output?',
    options: [
      { label: 'A', text: '3.33' },
      { label: 'B', text: '3' },
      { label: 'C', text: '4' },
      { label: 'D', text: '1' },
    ],
    correctAnswer: 'B',
    explanation: 'The // operator performs floor (integer) division, discarding the remainder. 10 ÷ 3 = 3.33…, so // gives 3.',
  },
  {
    id: 5,
    question: 'Which of the following correctly creates a list in Python?',
    options: [
      { label: 'A', text: 'my_list = (1, 2, 3)' },
      { label: 'B', text: 'my_list = {1, 2, 3}' },
      { label: 'C', text: 'my_list = [1, 2, 3]' },
      { label: 'D', text: 'my_list = <1, 2, 3>' },
    ],
    correctAnswer: 'C',
    explanation: 'Lists use square brackets []. Parentheses () create a tuple and curly braces {} create a set or dict.',
  },
  {
    id: 6,
    question: 'What is the result of: bool("") in Python?',
    options: [
      { label: 'A', text: 'True' },
      { label: 'B', text: 'False' },
      { label: 'C', text: 'None' },
      { label: 'D', text: 'Error' },
    ],
    correctAnswer: 'B',
    explanation: 'In Python, an empty string "" is falsy. bool("") returns False. Any non-empty string is truthy.',
  },
  {
    id: 7,
    question: 'Which operator is used to check equality in Python?',
    options: [
      { label: 'A', text: '=' },
      { label: 'B', text: ':=' },
      { label: 'C', text: '==' },
      { label: 'D', text: '===' },
    ],
    correctAnswer: 'C',
    explanation: '== checks equality. A single = is assignment, := is the walrus operator, and === does not exist in Python.',
  },
  {
    id: 8,
    question: 'What does the len() function return for the string "Python"?',
    options: [
      { label: 'A', text: '5' },
      { label: 'B', text: '6' },
      { label: 'C', text: '7' },
      { label: 'D', text: '"Python"' },
    ],
    correctAnswer: 'B',
    explanation: '"Python" has 6 characters: P-y-t-h-o-n. len() counts every character.',
  },
];

// ─────────────────────── Reading View Component ──────────────────────────────

interface ReadingViewProps { title: string; sections: ReadingSection[]; onClose: () => void; }

const ReadingView: React.FC<ReadingViewProps> = ({ title, sections, onClose }) => (
  <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
    <div className="flex items-center justify-between mb-5">
      <div className="flex items-center gap-2">
        <BookOpen className="h-5 w-5 text-indigo-600" />
        <span className="font-semibold text-gray-700">Reading Lesson</span>
      </div>
      <button onClick={onClose} className="text-sm text-gray-400 hover:text-gray-600 transition-colors">✕ Close</button>
    </div>
    <h2 className="text-xl font-bold text-gray-900 mb-6 pb-3 border-b border-gray-100">{title}</h2>
    <div className="space-y-6">
      {sections.map((section, i) => (
        <div key={i} className="pl-4 border-l-4 border-indigo-100">
          <h3 className="text-base font-semibold text-indigo-700 mb-2">{section.heading}</h3>
          <p className="text-gray-700 text-sm leading-relaxed mb-2">{section.body}</p>
          {section.bullets && (
            <ul className="space-y-1.5 text-sm text-gray-600 mt-2">
              {section.bullets.map((b, j) => (
                <li key={j} className="flex items-start gap-2">
                  <span className="text-indigo-400 mt-0.5 flex-shrink-0">•</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
    <div className="mt-8 pt-4 border-t border-gray-100 text-center">
      <button
        onClick={onClose}
        className="px-8 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium"
      >
        Done Reading ✓
      </button>
    </div>
  </div>
);

// ─────────────────────── Exercise View Component ─────────────────────────────

interface ExerciseViewProps { title: string; data: ExerciseData; onClose: () => void; }

const ExerciseView: React.FC<ExerciseViewProps> = ({ title, data, onClose }) => {
  const [checked, setChecked] = useState<number[]>([]);
  const toggle = (id: number) =>
    setChecked(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  const allDone = checked.length === data.tasks.length;

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <Dumbbell className="h-5 w-5 text-orange-500" />
          <span className="font-semibold text-gray-700">Practice Exercise</span>
        </div>
        <button onClick={onClose} className="text-sm text-gray-400 hover:text-gray-600 transition-colors">✕ Close</button>
      </div>
      <h2 className="text-xl font-bold text-gray-900 mb-2">{title}</h2>
      <p className="text-gray-500 text-sm mb-6">{data.intro}</p>

      {/* Progress bar */}
      <div className="mb-5">
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>Progress</span>
          <span>{checked.length}/{data.tasks.length} tasks</span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-2">
          <div
            className="bg-orange-500 h-2 rounded-full transition-all duration-500"
            style={{ width: `${(checked.length / data.tasks.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="space-y-3 mb-5">
        {data.tasks.map(task => (
          <label
            key={task.id}
            className={`flex items-start gap-3 p-3.5 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
              checked.includes(task.id)
                ? 'border-green-400 bg-green-50'
                : 'border-gray-200 hover:border-orange-300 hover:bg-orange-50'
            }`}
          >
            <input
              type="checkbox"
              className="mt-0.5 w-4 h-4 accent-green-500 flex-shrink-0"
              checked={checked.includes(task.id)}
              onChange={() => toggle(task.id)}
            />
            <span className={`text-sm ${checked.includes(task.id) ? 'text-green-700 line-through' : 'text-gray-800'}`}>
              <span className="font-semibold not-italic">Task {task.id}:</span> {task.instruction}
            </span>
          </label>
        ))}
      </div>

      {data.tip && (
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 mb-5">
          <p className="text-sm text-amber-800"><span className="font-semibold">💡 Tip:</span> {data.tip}</p>
        </div>
      )}

      {allDone && (
        <div className="bg-green-50 border border-green-300 rounded-lg p-4 mb-4 text-center">
          <p className="text-green-700 font-bold text-lg">🎉 Excellent work! Exercise complete!</p>
          <p className="text-green-600 text-sm mt-1">You can now mark this lesson as done.</p>
        </div>
      )}

      <div className="text-center">
        <button
          onClick={onClose}
          className={`px-8 py-2.5 rounded-lg font-medium transition-colors text-white ${
            allDone ? 'bg-green-600 hover:bg-green-700' : 'bg-orange-500 hover:bg-orange-600'
          }`}
        >
          {allDone ? 'Complete ✓' : `${checked.length}/${data.tasks.length} tasks done — keep going!`}
        </button>
      </div>
    </div>
  );
};

// ──────────────────────── Quiz View Component ────────────────────────────────

interface QuizViewProps { onClose: () => void; topic: string; }

const QuizView: React.FC<QuizViewProps> = ({ onClose, topic }) => {
  const [questions, setQuestions] = useState<AIQuizQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [showExplanation, setShowExplanation] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);

  useEffect(() => {
    // If it's the python module, we could use static, but let's always use AI
    generateAIQuiz(topic)
      .then(fetchedQuestions => {
        setQuestions(fetchedQuestions);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError("Failed to generate quiz with AI. Please try again later.");
        setLoading(false);
      });
  }, [topic]);

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-12 mb-6 flex flex-col items-center justify-center">
        <Loader className="h-10 w-10 text-blue-600 animate-spin mb-4" />
        <h3 className="text-lg font-semibold text-gray-800">Generating AI Quiz...</h3>
        <p className="text-gray-500 text-sm mt-2">Crafting custom questions for "{topic}"</p>
      </div>
    );
  }

  if (error || questions.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-8 mb-6 text-center">
        <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
          <RotateCcw className="h-8 w-8 text-red-500" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Oops!</h3>
        <p className="text-gray-600 mb-6">{error || "No questions generated."}</p>
        <button onClick={onClose} className="px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
          Back to Lessons
        </button>
      </div>
    );
  }

  const total = questions.length;
  const q = questions[currentQuestion];
  const chosen = selectedAnswers[q.id] || selectedAnswers[currentQuestion];
  const isCorrect = chosen === q.correctAnswer;

  const handleSelect = (label: string) => {
    if (chosen) return;
    // use currentQuestion index as key since AI ids might not be consistent
    setSelectedAnswers(prev => ({ ...prev, [currentQuestion]: label }));
    setShowExplanation(true);
  };

  const handleNext = () => {
    setShowExplanation(false);
    if (currentQuestion + 1 < total) setCurrentQuestion(prev => prev + 1);
    else setQuizFinished(true);
  };

  const handleRetry = () => {
    setSelectedAnswers({});
    setCurrentQuestion(0);
    setShowExplanation(false);
    setQuizFinished(false);
  };

  const score = Object.entries(selectedAnswers).filter(
    ([indexStr, ans]) => questions[Number(indexStr)]?.correctAnswer === ans
  ).length;

  const percentage = Math.round((score / total) * 100);

  const getOptionClass = (label: string) => {
    if (!chosen) return 'border-gray-200 bg-white hover:border-blue-400 hover:bg-blue-50 cursor-pointer';
    if (label === q.correctAnswer) return 'border-green-500 bg-green-50';
    if (label === chosen && label !== q.correctAnswer) return 'border-red-400 bg-red-50';
    return 'border-gray-200 bg-white opacity-60';
  };

  if (quizFinished) {
    const passed = percentage >= 70;
    return (
      <div className="bg-white rounded-xl shadow-lg p-8 mb-6 text-center">
        <div className={`w-24 h-24 rounded-full mx-auto flex items-center justify-center mb-6 ${passed ? 'bg-green-100' : 'bg-orange-100'}`}>
          {passed ? <Trophy className="h-12 w-12 text-green-500" /> : <RotateCcw className="h-12 w-12 text-orange-500" />}
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          {passed ? '🎉 Great Job!' : 'Keep Practicing!'}
        </h2>
        <p className="text-gray-500 mb-6">
          {passed ? `You've passed the ${topic} Knowledge Check!` : 'Review the lessons and try again to improve your score.'}
        </p>
        <div className="flex justify-center mb-8">
          <div className={`w-32 h-32 rounded-full border-8 flex flex-col items-center justify-center ${passed ? 'border-green-400' : 'border-orange-400'}`}>
            <span className={`text-3xl font-bold ${passed ? 'text-green-600' : 'text-orange-600'}`}>{percentage}%</span>
            <span className="text-xs text-gray-500">{score}/{total} correct</span>
          </div>
        </div>
        <div className="text-left mb-8 space-y-3">
          {questions.map((qItem, index) => {
            const ans = selectedAnswers[index];
            const correct = ans === qItem.correctAnswer;
            return (
              <div key={index} className={`flex items-start gap-3 p-3 rounded-lg ${correct ? 'bg-green-50' : 'bg-red-50'}`}>
                <span className={`mt-0.5 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold text-white ${correct ? 'bg-green-500' : 'bg-red-400'}`}>
                  {correct ? '✓' : '✗'}
                </span>
                <div>
                  <p className="text-sm font-medium text-gray-800">{qItem.question}</p>
                  {!correct && (
                    <p className="text-xs text-gray-500 mt-0.5">
                      Correct: <span className="font-semibold text-green-700">{qItem.correctAnswer}</span>
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex gap-3 justify-center">
          <button onClick={handleRetry} className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
            <RotateCcw className="h-4 w-4" /> Retry Quiz
          </button>
          <button onClick={onClose} className="px-5 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium">
            Back to Lessons
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <HelpCircle className="h-5 w-5 text-blue-600" />
          <span className="font-semibold text-gray-700">{topic} - AI Knowledge Check</span>
        </div>
        <span className="text-sm text-gray-500">Question {currentQuestion + 1} of {total}</span>
      </div>
      <div className="w-full bg-gray-100 rounded-full h-2 mb-6">
        <div className="bg-blue-600 h-2 rounded-full transition-all duration-500" style={{ width: `${(currentQuestion / total) * 100}%` }} />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-5">{q.question}</h3>
      <div className="space-y-3 mb-5">
        {q.options.map(opt => (
          <button
            key={opt.label}
            onClick={() => handleSelect(opt.label)}
            className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-all duration-200 flex items-center gap-3 ${getOptionClass(opt.label)}`}
          >
            <span className={`w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-sm font-bold border-2 transition-colors ${
              chosen === opt.label && opt.label === q.correctAnswer ? 'bg-green-500 border-green-500 text-white'
              : chosen === opt.label && opt.label !== q.correctAnswer ? 'bg-red-400 border-red-400 text-white'
              : opt.label === q.correctAnswer && chosen ? 'bg-green-500 border-green-500 text-white'
              : 'border-gray-300 text-gray-600'
            }`}>
              {opt.label}
            </span>
            <span className="text-sm text-gray-800 font-medium">{opt.text}</span>
          </button>
        ))}
      </div>
      {showExplanation && (
        <div className={`rounded-lg p-4 mb-5 border-l-4 ${isCorrect ? 'bg-green-50 border-green-500' : 'bg-red-50 border-red-400'}`}>
          <p className={`font-semibold mb-1 ${isCorrect ? 'text-green-700' : 'text-red-600'}`}>
            {isCorrect ? '✅ Correct!' : `❌ Incorrect — Correct answer: ${q.correctAnswer}`}
          </p>
          <p className="text-sm text-gray-700">{q.explanation}</p>
        </div>
      )}
      {chosen && (
        <button onClick={handleNext} className="w-full py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold">
          {currentQuestion + 1 < total ? 'Next Question →' : 'See Results'}
        </button>
      )}
    </div>
  );
};

// ────────────────────────── Active Lesson Panel ──────────────────────────────

type ActiveLessonState =
  | { kind: 'video'; lesson: Lesson }
  | { kind: 'reading'; lesson: Lesson }
  | { kind: 'exercise'; lesson: Lesson }
  | { kind: 'quiz' }
  | null;

// ──────────────────────── Main SkillBooster Component ───────────────────────

const SkillBooster: React.FC = () => {
  const { user, completeSkill, resetSkill } = useUser();
  const [selectedModule, setSelectedModule] = useState<SkillModule | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activePanel, setActivePanel] = useState<ActiveLessonState>(null);

  const categories = ['All', 'Programming', 'Data Science', 'Design', 'Business', 'Communication'];

  const skillModules: SkillModule[] = [
    // ── 1. Python Programming Fundamentals ─────────────────────────────────
    {
      id: 'python-basics',
      title: 'Python Programming Fundamentals',
      description: 'Learn the basics of Python programming in bite-sized daily lessons.',
      duration: '15 min/day × 14 days',
      difficulty: 'Beginner',
      category: 'Programming',
      lessons: [
        {
          id: 'lesson1', title: 'Variables and Data Types', type: 'video', duration: '13 min',
          videoUrl: 'https://www.youtube.com/embed/LKFrQXaoSMQ?si=oDNeIfypZ44MUy9R',
        },
        {
          id: 'lesson2', title: 'Basic Operations', type: 'video', duration: '5 min',
          videoUrl: 'https://www.youtube.com/embed/GEMZpw7ug-k?si=Lk1ibqUDy6zXocmJ',
        },
        {
          id: 'lesson3', title: 'Practice: Simple Calculator', type: 'video', duration: '12 min',
          videoUrl: 'https://www.youtube.com/embed/8ext9G7xspg',
        },
        { id: 'lesson4', title: 'Knowledge Check', type: 'quiz', duration: '5 min' },
      ],
    },

    // ── 2. Introduction to Data Analysis ──────────────────────────────────
    {
      id: 'data-analysis',
      title: 'Introduction to Data Analysis',
      description: 'Master data analysis concepts with practical examples and exercises.',
      duration: '15 min/day × 10 days',
      difficulty: 'Intermediate',
      category: 'Data Science',
      lessons: [
        {
          id: 'lesson1', title: 'What is Data Analysis?', type: 'video', duration: '6 min',
          videoUrl: 'https://www.youtube.com/embed/yZvFH7B6gKI',
        },
        {
          id: 'lesson2', title: 'Types of Data', type: 'reading', duration: '4 min',
          readingContent: typesOfDataReading,
        },
        {
          id: 'lesson3', title: 'Basic Statistics', type: 'video', duration: '8 min',
          videoUrl: 'https://www.youtube.com/embed/zouPoc49xbk',
        },
        {
          id: 'lesson4', title: 'Practice with Real Data', type: 'exercise', duration: '10 min',
          exerciseContent: dataExercise,
        },
      ],
    },

    // ── 3. UI/UX Design Principles ─────────────────────────────────────────
    {
      id: 'ui-design',
      title: 'UI/UX Design Principles',
      description: 'Learn essential design principles for creating user-friendly interfaces.',
      duration: '15 min/day × 12 days',
      difficulty: 'Beginner',
      category: 'Design',
      lessons: [
        {
          id: 'lesson1', title: 'Design Fundamentals', type: 'video', duration: '7 min',
          videoUrl: 'https://www.youtube.com/embed/wIuVvCuiJhU',
        },
        {
          id: 'lesson2', title: 'Color Theory', type: 'reading', duration: '6 min',
          readingContent: colorTheoryReading,
        },
        {
          id: 'lesson3', title: 'Typography Basics', type: 'video', duration: '8 min',
          videoUrl: 'https://www.youtube.com/embed/QrNi9FmdlxY',
        },
        {
          id: 'lesson4', title: 'Design Challenge', type: 'exercise', duration: '15 min',
          exerciseContent: designExercise,
        },
      ],
    },

    // ── 4. Effective Communication Skills ──────────────────────────────────
    {
      id: 'communication',
      title: 'Effective Communication Skills',
      description: 'Develop professional communication skills for career success.',
      duration: '15 min/day × 8 days',
      difficulty: 'Beginner',
      category: 'Communication',
      lessons: [
        {
          id: 'lesson1', title: 'Active Listening', type: 'video', duration: '6 min',
          videoUrl: 'https://www.youtube.com/embed/saXfavo1OQo',
        },
        {
          id: 'lesson2', title: 'Written Communication', type: 'reading', duration: '8 min',
          readingContent: writtenCommReading,
        },
        {
          id: 'lesson3', title: 'Presentation Skills', type: 'video', duration: '10 min',
          videoUrl: 'https://www.youtube.com/embed/eIho2S0ZahI',
        },
        {
          id: 'lesson4', title: 'Role-play Exercise', type: 'exercise', duration: '12 min',
          exerciseContent: communicationExercise,
        },
      ],
    },

    // ── 5. Strategic Business Management ───────────────────────────────────
    {
      id: 'business-mgmt',
      title: 'Strategic Business Management',
      description: 'Learn fundamental business strategies and management techniques.',
      duration: '15 min/day × 10 days',
      difficulty: 'Intermediate',
      category: 'Business',
      lessons: [
        {
          id: 'lesson1', title: 'Business Fundamentals', type: 'video', duration: '8 min',
          videoUrl: 'https://www.youtube.com/embed/OfUf2zNFdoQ',
        },
        {
          id: 'lesson2', title: 'Strategic Planning', type: 'reading', duration: '6 min',
          readingContent: strategicPlanningReading,
        },
        {
          id: 'lesson3', title: 'Leadership Essentials', type: 'video', duration: '10 min',
          videoUrl: 'https://www.youtube.com/embed/qp0HIF3SfI4',
        },
        {
          id: 'lesson4', title: 'Case Study Analysis', type: 'exercise', duration: '15 min',
          exerciseContent: businessExercise,
        },
      ],
    },

    // ── 6. Entrepreneurship 101 ────────────────────────────────────────────
    {
      id: 'entrepreneurship',
      title: 'Entrepreneurship 101',
      description: 'Start your journey as an entrepreneur with these essential skills.',
      duration: '15 min/day × 14 days',
      difficulty: 'Beginner',
      category: 'Business',
      lessons: [
        {
          id: 'lesson1', title: 'Ideation and Validation', type: 'video', duration: '9 min',
          videoUrl: 'https://www.youtube.com/embed/Wcs6kWniqzM',
        },
        {
          id: 'lesson2', title: 'Market Research 101', type: 'reading', duration: '7 min',
          readingContent: marketResearchReading,
        },
        {
          id: 'lesson3', title: 'Pitching Your Idea', type: 'video', duration: '12 min',
          videoUrl: 'https://www.youtube.com/embed/vDFUIzIHuHk',
        },
        {
          id: 'lesson4', title: 'Building a Business Plan', type: 'exercise', duration: '20 min',
          exerciseContent: entrepreneurExercise,
        },
      ],
    },

    // ── 7. Principles of Management ───────────────────────────────────────
    {
      id: 'Managment',
      title: 'Principles of Management',
      description: 'Learn fundamental management theories and how to apply them in the real world.',
      duration: '15 min/day × 10 days',
      difficulty: 'Intermediate',
      category: 'Business',
      lessons: [
        {
          id: 'lesson1', title: 'Introduction to Management', type: 'video', duration: '8 min',
          videoUrl: 'https://www.youtube.com/embed/UQCo3CkpX0s',
        },
        {
          id: 'lesson2', title: 'Planning & Strategy', type: 'reading', duration: '6 min',
          readingContent: strategicPlanningReading,
        },
        {
          id: 'lesson3', title: 'Leadership Styles', type: 'video', duration: '10 min',
          videoUrl: 'https://www.youtube.com/embed/v2PaZ8Nl2vs',
        },
        {
          id: 'lesson4', title: 'Management Case Study', type: 'exercise', duration: '15 min',
          exerciseContent: managementExercise,
        },
      ],
    },
  ];

  const filteredModules = skillModules.filter(m =>
    selectedCategory === 'All' || m.category === selectedCategory
  );
  const completedSkills = user?.completedSkills || [];
  const completedModules = filteredModules.filter(m => completedSkills.includes(m.id));

  const handleStartModule = (module: SkillModule) => {
    setSelectedModule(module);
    setActivePanel(null);
  };

  const handleCompleteModule = (moduleId: string) => {
    completeSkill(moduleId);
    setSelectedModule(null);
    setActivePanel(null);
  };

  const handleStartLesson = (lesson: Lesson) => {
    if (lesson.type === 'quiz') {
      setActivePanel({ kind: 'quiz' });
    } else if (lesson.type === 'video' && lesson.videoUrl) {
      setActivePanel({ kind: 'video', lesson });
    } else if (lesson.type === 'reading' && lesson.readingContent) {
      setActivePanel({ kind: 'reading', lesson });
    } else if (lesson.type === 'exercise' && lesson.exerciseContent) {
      setActivePanel({ kind: 'exercise', lesson });
    } else {
      alert('Content for this lesson is coming soon!');
    }
  };

  const getLessonIcon = (type: Lesson['type']) => {
    if (type === 'quiz') return <HelpCircle className="h-4 w-4 mr-2" />;
    if (type === 'reading') return <BookOpen className="h-4 w-4 mr-2" />;
    if (type === 'exercise') return <Dumbbell className="h-4 w-4 mr-2" />;
    return <Play className="h-4 w-4 mr-2" />;
  };

  const getLessonBtnClass = (type: Lesson['type']) => {
    if (type === 'quiz') return 'bg-purple-600 hover:bg-purple-700';
    if (type === 'reading') return 'bg-indigo-600 hover:bg-indigo-700';
    if (type === 'exercise') return 'bg-orange-500 hover:bg-orange-600';
    return 'bg-blue-600 hover:bg-blue-700';
  };

  const getLessonBtnLabel = (type: Lesson['type']) => {
    if (type === 'quiz') return 'Start Quiz';
    if (type === 'reading') return 'Read';
    if (type === 'exercise') return 'Start Exercise';
    return 'Watch Video';
  };

  // ── Module Detail View ────────────────────────────────────────────────────
  if (selectedModule) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Module Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <button
            onClick={() => { setSelectedModule(null); setActivePanel(null); }}
            className="text-blue-600 hover:text-blue-700 mb-4 flex items-center gap-1 text-sm font-medium"
          >
            ← Back to Skill Booster
          </button>
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">{selectedModule.title}</h1>
              <p className="text-gray-600 mb-4">{selectedModule.description}</p>
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <span className="flex items-center"><Clock className="h-4 w-4 mr-1" />{selectedModule.duration}</span>
                <span className={`px-2 py-1 rounded text-xs font-medium ${
                  selectedModule.difficulty === 'Beginner' ? 'bg-green-100 text-green-700'
                  : selectedModule.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-700'
                  : 'bg-red-100 text-red-700'
                }`}>
                  {selectedModule.difficulty}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Active Panel — Video */}
        {activePanel?.kind === 'video' && activePanel.lesson.videoUrl && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">{activePanel.lesson.title}</h2>
              <button onClick={() => setActivePanel(null)} className="text-sm text-gray-400 hover:text-gray-600">✕ Close</button>
            </div>
            <div className="aspect-video w-full">
              {activePanel.lesson.videoUrl.includes('youtube.com') || activePanel.lesson.videoUrl.includes('youtu.be') ? (
                <iframe
                  className="w-full h-full rounded-lg"
                  src={activePanel.lesson.videoUrl}
                  title={activePanel.lesson.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              ) : (
                <video className="w-full h-full rounded-lg bg-black" controls playsInline preload="metadata" src={activePanel.lesson.videoUrl} />
              )}
            </div>
          </div>
        )}

        {/* Active Panel — Reading */}
        {activePanel?.kind === 'reading' && activePanel.lesson.readingContent && (
          <ReadingView
            title={activePanel.lesson.title}
            sections={activePanel.lesson.readingContent}
            onClose={() => setActivePanel(null)}
          />
        )}

        {/* Active Panel — Exercise */}
        {activePanel?.kind === 'exercise' && activePanel.lesson.exerciseContent && (
          <ExerciseView
            title={activePanel.lesson.title}
            data={activePanel.lesson.exerciseContent}
            onClose={() => setActivePanel(null)}
          />
        )}

        {/* Active Panel — Quiz */}
        {activePanel?.kind === 'quiz' && (
          <QuizView topic={selectedModule.title} onClose={() => setActivePanel(null)} />
        )}

        {/* Lessons List */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">Lessons</h2>
          {selectedModule.lessons.map((lesson, index) => (
            <div key={lesson.id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getLessonBtnClass(lesson.type)}`}>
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
                <button
                  onClick={() => handleStartLesson(lesson)}
                  className={`px-4 py-2 rounded-lg transition-colors flex items-center text-white text-sm font-medium ${getLessonBtnClass(lesson.type)}`}
                >
                  {getLessonIcon(lesson.type)}
                  {getLessonBtnLabel(lesson.type)}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Complete Module */}
        <div className="mt-8 text-center">
          <button
            onClick={() => handleCompleteModule(selectedModule.id)}
            className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold"
          >
            ✓ Complete Module
          </button>
        </div>
      </div>
    );
  }

  // ── Module Grid View ──────────────────────────────────────────────────────
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Skill Booster</h1>
        <p className="text-gray-600">Build job-ready skills with 15-minute daily learning modules</p>
      </div>

      {/* Progress Overview */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">{completedModules.length}</div>
            <div className="text-sm text-gray-600">Completed Modules</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">{completedModules.length * 15}</div>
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
                selectedCategory === category ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Skill Module Cards */}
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
                  {isCompleted && <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0" />}
                </div>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <Clock className="h-4 w-4 mr-2" />{module.duration}
                  </div>
                  <div className="flex items-center text-sm">
                    <Target className="h-4 w-4 mr-2 text-purple-600" />
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                      module.difficulty === 'Beginner' ? 'bg-green-100 text-green-700'
                      : module.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-700'
                      : 'bg-red-100 text-red-700'
                    }`}>
                      {module.difficulty}
                    </span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Award className="h-4 w-4 mr-2 text-blue-600" />{module.category}
                  </div>
                </div>

                {/* Lesson type badges */}
                <div className="mb-4">
                  <div className="text-sm font-medium text-gray-700 mb-2">{module.lessons.length} Lessons</div>
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {module.lessons.map(l => (
                      <span key={l.id} className={`text-xs px-2 py-0.5 rounded-full text-white ${getLessonBtnClass(l.type)}`}>
                        {l.type}
                      </span>
                    ))}
                  </div>
                  <div className="space-y-1">
                    {module.lessons.slice(0, 2).map(lesson => (
                      <div key={lesson.id} className="text-xs text-gray-600 flex items-center">
                        <span className="w-1 h-1 bg-gray-400 rounded-full mr-2"></span>
                        {lesson.title}
                      </div>
                    ))}
                    {module.lessons.length > 2 && (
                      <div className="text-xs text-gray-500">+{module.lessons.length - 2} more lessons</div>
                    )}
                  </div>
                </div>

                {isCompleted ? (
                  <div className="flex gap-2">
                    <button
                      disabled
                      className="flex-1 py-2 px-4 rounded-lg font-medium transition-colors bg-gray-100 text-gray-500 cursor-not-allowed"
                    >
                      Completed ✓
                    </button>
                    <button
                      onClick={() => resetSkill(module.id)}
                      className="px-4 py-2 rounded-lg font-medium transition-colors bg-blue-100 text-blue-600 hover:bg-blue-200 flex items-center justify-center"
                      title="Reload lesson"
                    >
                      <RotateCcw className="h-5 w-5" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => handleStartModule(module)}
                    className="w-full py-2 px-4 rounded-lg font-medium transition-colors bg-blue-600 text-white hover:bg-blue-700"
                  >
                    Start Learning
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {filteredModules.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4"><Target className="h-16 w-16 mx-auto" /></div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No modules found</h3>
          <p className="text-gray-600">Try selecting a different category to find relevant skill modules.</p>
        </div>
      )}
    </div>
  );
};

export default SkillBooster;
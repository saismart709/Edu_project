const fs = require('fs');
const path = require('path');

const enPath = path.join(__dirname, 'src/i18n/locales/en.json');
const tePath = path.join(__dirname, 'src/i18n/locales/te.json');

let enData = JSON.parse(fs.readFileSync(enPath, 'utf8'));
let teData = JSON.parse(fs.readFileSync(tePath, 'utf8'));

enData.assessmentPage = {
  title: "Career Assessment",
  subtitle: "Discover your strengths and interests to find the right career path",
  questionOf: "Question {{current}} of {{total}}",
  complete: "{{progress}}% Complete",
  previous: "Previous",
  next: "Next",
  completeAssessment: "Complete Assessment",
  whatWeAssess: "What we assess",
  whatWeAssessDesc: "Your interests, skills, values, and personality traits",
  timeCommitment: "Time commitment",
  timeCommitmentDesc: "Takes about 10-15 minutes to complete",
  yourProgress: "Your progress",
  yourRecommendedCareer: "Your Recommended Career",
  viewRoadmap: "View My Roadmap",
  retakeAssessment: "Retake Assessment",
  questions: [
    {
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
      text: "How do you handle pressure and deadlines?",
      options: [
        "By carefully planning and organizing my work",
        "By thinking creatively to find solutions",
        "By seeking support and collaboration",
        "By focusing on technical solutions",
        "By prioritizing and delegating tasks"
      ]
    }
  ]
};

teData.assessmentPage = {
  title: "కెరీర్ అసెస్‌మెంట్",
  subtitle: "సరైన కెరీర్ మార్గాన్ని కనుగొనడానికి మీ ఆసక్తులను మరియు బలాన్ని కనుగొనండి",
  questionOf: "ప్రశ్న {{current}} / {{total}}",
  complete: "{{progress}}% పూర్తయింది",
  previous: "గత",
  next: "తదుపరి",
  completeAssessment: "అసెస్‌మెంట్ పూర్తి చేయండి",
  whatWeAssess: "మేము ఏమి అంచనా వేస్తాము",
  whatWeAssessDesc: "మీ ఆసక్తులు, నైపుణ్యాలు, విలువలు మరియు వ్యక్తిత్వ లక్షణాలు",
  timeCommitment: "సమయం",
  timeCommitmentDesc: "పూర్తి చేయడానికి 10-15 నిమిషాలు పడుతుంది",
  yourProgress: "మీ పురోగతి",
  yourRecommendedCareer: "మీకు సిఫార్సు చేయబడిన కెరీర్",
  viewRoadmap: "నా రోడ్‌మ్యాప్ చూడండి",
  retakeAssessment: "మళ్లీ అసెస్‌మెంట్ తీసుకోండి",
  questions: [
    {
      text: "మీరు ఈ కార్యకలాపాలలో దేనిని ఎక్కువగా ఇష్టపడతారు?",
      options: [
        "సంక్లిష్టమైన గణిత సమస్యలను పరిష్కరించడం",
        "సృజనాత్మక విజువల్స్ లేదా ఇంటర్‌ఫేస్‌లను డిజైన్ చేయడం",
        "ఇతరులకు సహాయం చేయడం మరియు చూసుకోవడం",
        "డేటా మరియు నమూనాలను విశ్లేషించడం",
        "బృందాలను నడిపించడం మరియు నిర్వహించడం"
      ]
    },
    {
      text: "మీరు ఎలాంటి పని వాతావరణాన్ని ఇష్టపడతారు?",
      options: [
        "నిర్మాణాత్మక మరియు ఊహించదగిన",
        "సృజనాత్మక మరియు అనువైన",
        "వేగవంతమైన మరియు డైనమిక్",
        "ప్రశాంతమైన మరియు ఏకాగ్రతతో",
        "సహకార మరియు బృంద ఆధారిత"
      ]
    },
    {
      text: "మీ బలమైన నైపుణ్యాలు ఏమిటి?",
      options: [
        "తార్కిక తార్కికం మరియు విశ్లేషణ",
        "సృజనాత్మకత మరియు కళాత్మక సామర్థ్యం",
        "కమ్యూనికేషన్ మరియు సానుభూతి",
        "సాంకేతిక మరియు కంప్యూటర్ నైపుణ్యాలు",
        "నాయకత్వం మరియు నిర్ణయం తీసుకోవడం"
      ]
    },
    {
      text: "మీకు ఎక్కువగా ఆసక్తి ఉన్న సబ్జెక్టులు ఏమిటి?",
      options: [
        "గణితం మరియు భౌతిక శాస్త్రం",
        "కళలు మరియు డిజైన్",
        "సైకాలజీ మరియు సోషియాలజీ",
        "కంప్యూటర్ సైన్స్ మరియు టెక్నాలజీ",
        "వ్యాపారం మరియు ఆర్థిక శాస్త్రం"
      ]
    },
    {
      text: "సమస్య పరిష్కారాన్ని మీరు ఎలా సంప్రదిస్తారు?",
      options: [
        "క్రమబద్ధంగా, దశలవారీ విశ్లేషణతో",
        "సృజనాత్మకంగా, కొత్త ఆలోచనలతో",
        "సహకారంతో, ఇతరులతో చర్చించడం ద్వారా",
        "సాంకేతికంగా, టూల్స్ మరియు టెక్నాలజీ ఉపయోగించి",
        "వ్యూహాత్మకంగా, పెద్ద చిత్రాన్ని పరిగణనలోకి తీసుకుని"
      ]
    },
    {
      text: "మీరు ఎలాంటి ప్రాజెక్టులపై పనిచేయడానికి ఇష్టపడతారు?",
      options: [
        "పరిశోధన మరియు విశ్లేషణ ప్రాజెక్టులు",
        "సృజనాత్మక మరియు డిజైన్ ప్రాజెక్టులు",
        "కమ్యూనిటీ సేవా ప్రాజెక్టులు",
        "సాంకేతిక మరియు కోడింగ్ ప్రాజెక్టులు",
        "వ్యాపార అభివృద్ధి ప్రాజెక్టులు"
      ]
    },
    {
      text: "కెరీర్‌లో మీకు ఏ విలువ అత్యంత ముఖ్యమైనది?",
      options: [
        "మేధోపరమైన సవాలు",
        "సృజనాత్మక వ్యక్తీకరణ",
        "ఇతరులకు సహాయం చేయడం",
        "ఆవిష్కరణ మరియు సాంకేతికత",
        "ఆర్థిక విజయం"
      ]
    },
    {
      text: "కొత్త విషయాలను నేర్చుకోవడానికి మీరు ఎలా ఇష్టపడతారు?",
      options: [
        "చదవడం మరియు పరిశోధన ద్వారా",
        "ప్రాక్టికల్ ప్రయోగాల ద్వారా",
        "చర్చ మరియు సహకారం ద్వారా",
        "ఆన్‌లైన్ కోర్సులు మరియు ట్యుటోరియల్స్ ద్వారా",
        "మెంటర్‌షిప్ మరియు పరిశీలన ద్వారా"
      ]
    },
    {
      text: "మీ పని ద్వారా మీరు ఎలాంటి ప్రభావాన్ని చూపాలనుకుంటున్నారు?",
      options: [
        "శాస్త్రీయ లేదా సాంకేతిక పురోగతి",
        "సౌందర్య లేదా సాంస్కృతిక సహకారం",
        "ప్రజల జీవితాలను మరియు శ్రేయస్సును మెరుగుపరచడం",
        "సమర్థవంతమైన వ్యవస్థలు మరియు పరిష్కారాలను సృష్టించడం",
        "విజయవంతమైన సంస్థలను నిర్మించడం"
      ]
    },
    {
      text: "ఈ పనులలో దేనిని మీరు అత్యంత సంతృప్తికరంగా భావిస్తారు?",
      options: [
        "సంక్లిష్ట సమీకరణాన్ని పరిష్కరించడం",
        "అందమైన యూజర్ ఇంటర్‌ఫేస్‌ను డిజైన్ చేయడం",
        "కష్టకాలంలో ఉన్నవారికి కౌన్సెలింగ్ ఇవ్వడం",
        "సాఫ్ట్‌వేర్ అప్లికేషన్‌ను రూపొందించడం",
        "వ్యాపార ఒప్పందాన్ని ముగించడం"
      ]
    },
    {
      text: "ఒత్తిడి మరియు గడువులను మీరు ఎలా నిర్వహిస్తారు?",
      options: [
        "నా పనిని జాగ్రత్తగా ప్లాన్ చేయడం మరియు నిర్వహించడం ద్వారా",
        "పరిష్కారాలను కనుగొనడానికి సృజనాత్మకంగా ఆలోచించడం ద్వారా",
        "మద్దతు మరియు సహకారాన్ని కోరడం ద్వారా",
        "సాంకేతిక పరిష్కారాలపై దృష్టి సారించడం ద్వారా",
        "పనులకు ప్రాధాన్యత ఇవ్వడం మరియు ఇతరులకు అప్పగించడం ద్వారా"
      ]
    }
  ]
};

fs.writeFileSync(enPath, JSON.stringify(enData, null, 2), 'utf8');
fs.writeFileSync(tePath, JSON.stringify(teData, null, 2), 'utf8');

console.log("Locales updated!");

import {
  SchoolInfo,
  CurriculumGradeLevel,
  CampusFacility,
  BusRoute,
  HouseInfo,
  NoticeItem,
  PublicDisclosureDoc,
  FaqItem,
  StudentShowcaseItem,
  StudentSuccessStory,
  DownloadableAdmissionForm,
  FeedbackSubmission
} from '../types';

export const ASSET_IMAGES = {
  campusBuilding: "/src/assets/images/schoolbuilding.jpg",
  principalPortrait: "/src/assets/images/principal_ankleshwar.jpg",
  scienceLab: "/src/assets/images/podar_science_lab_1788158336890.jpg",
  libraryHall: "/src/assets/images/podar_library_hall_1788158351408.jpg",
  sportsArena: "/src/assets/images/podar_sports_arena_1788158365357.jpg",
  jumboKids: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=1200&q=80",
  auditorium: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=80",
  computerLab: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80"
};

export const SCHOOL_INFO: SchoolInfo = {
  name: "Podar World School, Ankleshwar",
  tagline: "Traditional Values, Modern Education | Inspiring Minds, Transforming Lives",
  affiliationNo: "430377",
  schoolCode: "10373",
  establishedYear: 2016,
  networkEstYear: 1927,
  trustName: "Saroj Ganesh Podar Trust (Podar Education Network)",
  board: "Central Board of Secondary Education (CBSE), New Delhi",
  status: "Senior Secondary (Playgroup to Grade XII - Science & Commerce)",
  principal: {
    name: "Mr. Ajit Hukkerikar",
    qualifications: "M.A., B.Ed.",
    experience: "30+ years in premier education & school administration (17 yrs teaching, 13+ yrs leadership)",
    message: `I feel proud and privileged to be a part of this esteemed institution as the Principal.

Podar World School places great emphasis on inculcating moral values among students. We strive to empower our students to acquire, demonstrate, articulate, and value knowledge.

Podar Family firmly believes that at a great school, it is not just knowledge that is acquired, but more importantly, the skills and habits that last a lifetime. We prepare our students not only for life, but for a purposeful life.

PWS constantly strives to achieve the all-round development of its students. There is no doubt that this institution has set high standards of academic achievement, but at the same time, we also focus on the physical, social, emotional, mental, and spiritual development of our young minds.

The extracurricular activities offered at our school are truly a valuable platform, helping students gain confidence and excel in every field. The deep roots of India’s rich cultural heritage and mythology are also inculcated among our students.

Keeping pace with advanced modern technology, our traditional classrooms have been upgraded into smart classrooms equipped with CCTV cameras. The introduction of subjects like Artificial Intelligence and Web Designing will certainly help our students cope with the rapid advancements in science and technology.

The need of the hour is not merely to impart bookish knowledge, but to equip our students with 21st-century skills such as critical thinking, creativity, communication, collaboration, digital literacy, financial literacy, and adaptability.

I personally believe that “Discipline is the backbone of success,” and we train our students to be self-disciplined individuals. Our ultimate goal is to provide a world-class learning experience to our students so that they become lifelong learners, achieve excellence, and contribute positively to the global community with the core values of respect and tolerance.

Best wishes for an enriching and fruitful academic year!`
  },
  address: {
    line1: "Near Rajpipla Cross Road, Behind Varsha Hotel",
    landmark: "National Highway 8 (NH-8) Corridor",
    highway: "NH-48 / NH-8 Expressway Link",
    city: "Ankleshwar",
    district: "Bharuch",
    state: "Gujarat",
    pincode: "393002"
  },
  contact: {
    phoneGeneral: "+91 72010 48000",
    phoneAdmissions: "+91 72010 49000",
    emailGeneral: "ankleshwar@podar.org",
    emailPrincipal: "principal.ankleshwar@podar.org",
    officeHours: "Monday to Saturday: 8:00 AM - 4:00 PM (2nd & 4th Sat Closed)",
    schoolTimings: {
      prePrimary: "8:30 AM – 12:30 PM (Mon to Fri)",
      primarySecondary: "7:45 AM – 1:50 PM (Mon to Sat)",
      seniorSecondary: "7:45 AM – 2:15 PM (Mon to Sat)"
    }
  },
  socialLinks: {
    facebook: "https://www.facebook.com/PodarWorldSchoolAnkleshwar",
    youtube: "https://www.youtube.com/@PodarEducationNetwork",
    instagram: "https://www.instagram.com/podareducationnetwork",
    linkedin: "https://www.linkedin.com/company/podar-education-network"
  }
};

export const QUICK_STATS = [
  { label: "Legacy of Excellence", value: "97+", suffix: "Years", desc: "Podar Network established in 1927" },
  { label: "CBSE Affiliation Code", value: "430377", suffix: "", desc: "School Code: 10373 (Senior Sec.)" },
  { label: "CBSE Board Pass Rate", value: "100%", suffix: "", desc: "Consistent top academic scores in Bharuch dist." },
  { label: "Teacher-Student Ratio", value: "1:20", suffix: "", desc: "Personalized mentorship & dedicated attention" },
  { label: "Smart & 3D Tech Labs", value: "100%", suffix: "Digital", desc: "3D AR Classrooms, STEM & Robotics" },
  { label: "Safe Transport Coverage", value: "35+", suffix: "Routes", desc: "GPS & CCTV live-monitored fleet" },
];

export const FOUR_PILLARS = [
  {
    name: "Adarsh",
    meaning: "Idealism & Moral Leadership",
    slogan: "Exemplary Character in Every Action",
    color: "from-blue-700 to-indigo-900",
    goldBorder: "border-amber-400/80",
    badgeBg: "bg-amber-400 text-blue-950",
    icon: "Award",
    description: "Cultivating noble ideals, personal accountability, and moral integrity so that every Podar student serves as a role model and ethical pioneer for society."
  },
  {
    name: "Satya",
    meaning: "Truth & Intellectual Honesty",
    slogan: "Truth Prevails Always (सत्यमेव जयते)",
    color: "from-blue-800 to-cyan-900",
    goldBorder: "border-amber-400/80",
    badgeBg: "bg-amber-400 text-blue-950",
    icon: "ShieldCheck",
    description: "Instilling deep respect for empirical truth, transparent communication, academic honesty, and fearless pursuit of knowledge."
  },
  {
    name: "Ahimsa",
    meaning: "Compassion, Peace & Empathy",
    slogan: "Universal Respect and Harmony",
    color: "from-emerald-800 to-teal-950",
    goldBorder: "border-amber-400/80",
    badgeBg: "bg-amber-400 text-emerald-950",
    icon: "HeartHandshake",
    description: "Fostering non-violence in thought and action, universal empathy for all living beings, environmental consciousness, and inclusive dialogue."
  },
  {
    name: "Seva",
    meaning: "Selfless Service & Altruism",
    slogan: "Service Before Self (सेवा परमो धर्मः)",
    color: "from-amber-700 to-yellow-900",
    goldBorder: "border-amber-300",
    badgeBg: "bg-amber-300 text-amber-950",
    icon: "HelpingHand",
    description: "Nurturing civic duty, community outreach, active philanthropy, and dedication to uplifting underprivileged sections of our surrounding society."
  }
];

export const HOUSES: HouseInfo[] = [
  {
    name: "Adarsh House",
    color: "Royal Gold & Navy",
    bgLight: "bg-gradient-to-br from-amber-50 to-blue-50/40",
    borderColor: "border-amber-400",
    textColor: "text-amber-700",
    motto: "Honor, Character, Leadership",
    virtue: "Moral Courage & Distinction",
    description: "Celebrates ethical fortitude, visionary leadership, and exemplary role modeling across academic and community life.",
    icon: "Award"
  },
  {
    name: "Satya House",
    color: "Sapphire Blue",
    bgLight: "bg-gradient-to-br from-blue-50 to-indigo-50/40",
    borderColor: "border-blue-500",
    textColor: "text-blue-700",
    motto: "Truth Prevails Always",
    virtue: "Integrity & Wisdom",
    description: "Champions authenticity, rigorous scientific curiosity, and relentless quest for empirical truth.",
    icon: "ShieldCheck"
  },
  {
    name: "Ahimsa House",
    color: "Emerald Green",
    bgLight: "bg-gradient-to-br from-emerald-50 to-teal-50/40",
    borderColor: "border-emerald-500",
    textColor: "text-emerald-700",
    motto: "Harmony and Empathy in Action",
    virtue: "Compassion & Respect",
    description: "Fosters environmental stewardship, non-violent resolution, kindness, and deep respect for every soul.",
    icon: "Heart"
  },
  {
    name: "Seva House",
    color: "Crimson & Bronze",
    bgLight: "bg-gradient-to-br from-rose-50 to-amber-50/40",
    borderColor: "border-rose-500",
    textColor: "text-rose-700",
    motto: "Service Before Self",
    virtue: "Altruism & Civic Duty",
    description: "Dedicated to social outreach, community upliftment, teamwork, and compassionate contributions to humanity.",
    icon: "HelpingHand"
  }
];

export const STUDENT_SHOWCASE: StudentShowcaseItem[] = [
  {
    id: "sc-1",
    title: "CBSE Class XII Science District Topper",
    studentName: "Aarav K. Patel",
    grade: "Grade XII (Science - PCM)",
    category: "Academics",
    badge: "District Rank 1 | 98.4%",
    award: "CBSE Merit Certificate of Excellence & Full Scholastic Honour",
    year: "Batch 2025-26",
    scoreOrMetric: "98.4% Aggregate (100/100 in Physics & Mathematics)",
    story: "Aarav secured the highest score across Bharuch district in CBSE Class XII Board examinations. He attributed his conceptual mastery to the Podar Innovation Center's 3D simulation modules and constant guidance from expert faculty.",
    quote: "Podar World School taught me not just to memorize formulas, but to visualize principles in 3D and apply them to real-world engineering problems.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
    featured: true
  },
  {
    id: "sc-2",
    title: "National Canva Education Innovation Laureate",
    studentName: "Diya R. Shah & Team Innovators",
    grade: "Grade IX",
    category: "Innovation & STEM",
    badge: "National Gold Trophy",
    award: "1st Prize at All-India Canva Design & AI Storytelling Challenge",
    year: "2026",
    scoreOrMetric: "1st out of 4,200+ School Entries Nationally",
    story: "Created an interactive digital documentary on 'Water Conservation in Ankleshwar's Industrial Belt' using generative graphics, data infographics, and augmented narration.",
    quote: "Our robotics and computer lab teachers encouraged us to use design tools to tackle environmental challenges in our own city.",
    image: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=800&q=80",
    featured: true
  },
  {
    id: "sc-3",
    title: "Gujarat State CBSE Athletic Meet Gold Medalist",
    studentName: "Devansh N. Vasava",
    grade: "Grade X",
    category: "Sports",
    badge: "State 100m Sprint Champion",
    award: "Gold Medal - Gujarat State Inter-School Athletics Championship",
    year: "2025-26",
    scoreOrMetric: "Timing: 11.24s (State Record in Under-17 Category)",
    story: "Trained under Podar's NIS-certified athletic coaches on the school's running track, Devansh represented Gujarat at the National CBSE Games in Delhi.",
    quote: "The rigorous training, diet support, and world-class sports ground at Podar gave me the speed and discipline to break the state record.",
    image: "https://images.unsplash.com/photo-1517649763962-0c623266ddc0?auto=format&fit=crop&w=800&q=80",
    featured: true
  },
  {
    id: "sc-4",
    title: "All-India Inter-Podar Classical Music & Dance Prodigy",
    studentName: "Ananya M. Trivedi",
    grade: "Grade VII",
    category: "Cultural",
    badge: "Nritya Ratna Gold Award",
    award: "National 1st Prize in Kathak & Hindustani Classical Vocal",
    year: "2026",
    scoreOrMetric: "Unanimous 1st Place across 140+ Podar Schools",
    story: "Ananya captivated judges with a 20-minute rhythmic Kathak performance blending traditional thumri with modern storytelling in our school auditorium.",
    quote: "The cultural stage at Podar World School Ankleshwar gave me the confidence to perform fearlessly in front of thousands.",
    image: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=800&q=80",
    featured: false
  },
  {
    id: "sc-5",
    title: "CBSE Class X Board 97.8% & National Cyber Olympiad Gold",
    studentName: "Rohan S. Mehta",
    grade: "Grade X",
    category: "Academics",
    badge: "AIR 14 in NCO",
    award: "International Gold Medal - Science Olympiad Foundation & CBSE Merit",
    year: "2025-26",
    scoreOrMetric: "97.8% in CBSE Class X & All-India Rank 14",
    story: "Rohan achieved 100/100 in Mathematics and Social Science in his Class X board exams while concurrently winning the National Cyber Olympiad.",
    quote: "Podar's coding curriculum from Grade 3 sparked my fascination with algorithms and helped me excel in competitive Olympiads.",
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=800&q=80",
    featured: false
  },
  {
    id: "sc-6",
    title: "District Under-14 Football Tournament Champions",
    studentName: "PWS Ankleshwar Blue Strikers",
    grade: "Grades VI to VIII Team",
    category: "Sports",
    badge: "District Champions Trophy",
    award: "1st Place - Bharuch District Inter-School Football Cup",
    year: "2026",
    scoreOrMetric: "Undefeated in 6 Matches (18 Goals Scored, 0 Conceded)",
    story: "The school football team demonstrated exceptional tactical teamwork, stamina, and sportsmanship to clinch the championship trophy against 24 schools.",
    quote: "Our coaches emphasized camaraderie and relentless discipline on the pitch. We play with the spirit of Ahimsa and Adarsh!",
    image: "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=800&q=80",
    featured: false
  }
];

export const STUDENT_SUCCESS_STORIES: StudentSuccessStory[] = [
  {
    id: "ss-1",
    headline: "From Podar Ankleshwar Classrooms to IIT Bombay Computer Science",
    studentName: "Karan Joshi",
    batch: "Class of 2023 Alumni",
    achievement: "Secured All-India Rank 128 in JEE Advanced",
    field: "Computer Science & Artificial Intelligence",
    narrative: "Karan studied at Podar World School Ankleshwar from Grade 6 to Grade 12. Benefitting from specialized science labs, advanced coding workshops, and one-on-one faculty mentoring, he cracked JEE Advanced on his first attempt and is now building next-generation machine learning systems.",
    mentorQuote: "'Karan embodied our pillar of Satya and relentless inquiry. Even in Grade 8, he was experimenting with advanced physics models in our 3D lab.' — Physics Faculty",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "ss-2",
    headline: "Pioneering Eco-Sustainable Startups & National Youth Parliament Delegate",
    studentName: "Sneha Dave",
    batch: "Class of 2024 Alumni",
    achievement: "Founded 'BioClean Green' & Top Speaker at National Youth Parliament",
    field: "Environmental Economics & Public Policy",
    narrative: "During her years at Podar, Sneha led the Eco-Club and represented Gujarat at the National Youth Parliament in New Delhi. She later secured a full scholarship at Shri Ram College of Commerce (SRCC), Delhi University.",
    mentorQuote: "'Sneha lived the value of Seva every single day, spearheading tree plantation drives and community literacy camps in Ankleshwar.' — Vice Principal",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80"
  }
];

export const CURRICULUM_LEVELS: CurriculumGradeLevel[] = [
  {
    id: "jumbo-kids",
    title: "Podar Jumbo Kids (Early Childhood)",
    badge: "Playgroup to Senior KG",
    grades: "Playgroup, Nursery, Jr. KG, Sr. KG",
    ageGroup: "2 to 5.5 Years",
    description: "Kiducation framework rooted in neuroscience, brain gym, and multi-sensory stimulation to spark boundless curiosity without rote pressure.",
    keyPillars: [
      "Multi-Sensory Spa & Kinaesthetic Learning",
      "Symphony Phonics & Early Numeracy",
      "Montessori & Reggio Emilia-Inspired Play Zones",
      "Gross & Fine Motor Skill Workshops"
    ],
    subjects: [
      "Language & Phonics",
      "Number Readiness & Logic",
      "Sensory & Environmental Awareness",
      "Creative Expressions & Music",
      "Physical Agility & Yoga for Tots"
    ],
    features: [
      "No homework stress for toddlers",
      "Specialized early-learning certified educators",
      "Child-safe soft floor play equipment & splash pool",
      "Daily hygiene & nutritious snack time routines"
    ],
    image: ASSET_IMAGES.jumboKids
  },
  {
    id: "primary-school",
    title: "Primary School (Foundation & Discovery)",
    badge: "Grades I to V",
    grades: "Grade 1 to Grade 5",
    ageGroup: "6 to 10 Years",
    description: "Holistic integration of conceptual learning, linguistic fluency, mathematical reasoning, and hands-on scientific curiosity powered by the Podar Innovation Center (PIC).",
    keyPillars: [
      "3D Interactive Audio-Visual Learning",
      "Podar Innovation Center Integrated Curriculum",
      "Money Smart School Financial Literacy Modules",
      "Coding & Computational Thinking from Grade 3"
    ],
    subjects: [
      "English Language & Literature",
      "Mathematics & Mental Math",
      "Environmental Studies (EVS) / General Science",
      "Second Language (Hindi / Gujarati)",
      "Computer Science & AI Basics",
      "Art, Craft, Music & Physical Education"
    ],
    features: [
      "Weekly library & reading circles",
      "Project-based thematic exhibitions",
      "Inter-house competitions & public speaking",
      "Remedial learning support & individualized attention"
    ],
    image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "middle-school",
    title: "Middle School (Exploration & Mastery)",
    badge: "Grades VI to VIII",
    grades: "Grade 6 to Grade 8",
    ageGroup: "11 to 13 Years",
    description: "Deepening inquiry-based analysis in science, mathematics, humanities, and technology, preparing students for board examination rigour.",
    keyPillars: [
      "Augmented Reality (AR) Science Demonstrations",
      "Robotics, IoT & Artificial Intelligence Curriculum",
      "Third Language Choice (Sanskrit / Gujarati)",
      "Life Skills, Ethics & Environmental Stewardship"
    ],
    subjects: [
      "English (Advanced Literature & Grammar)",
      "Mathematics & Geometry Lab Applications",
      "General Science (Physics, Chemistry, Biology Modules)",
      "Social Science (History, Geography, Political Life)",
      "Languages (Hindi, Sanskrit / Regional Gujarati)",
      "Information Technology & Coding",
      "Health, Yoga & Physical Education"
    ],
    features: [
      "Dedicated Science & Math Laboratories",
      "Model United Nations (MUN) & Debate Club",
      "Educational excursions & field trips",
      "Career exploration and aptitude mapping"
    ],
    image: ASSET_IMAGES.scienceLab
  },
  {
    id: "secondary-school",
    title: "Secondary School (CBSE Board Excellence)",
    badge: "Grades IX & X",
    grades: "Grade 9 & Grade 10",
    ageGroup: "14 to 15 Years",
    description: "Rigorous CBSE Board preparation paired with regular diagnostic assessments, Olympiad coaching, and personality development.",
    keyPillars: [
      "CBSE Curriculum Mastery & Remedial Clinics",
      "Science Composite & Advanced Computer Labs",
      "Mental Health & Career Counseling Mentorship",
      "House Leadership & Community Outreach (Seva)"
    ],
    subjects: [
      "English Communicative / Language & Literature",
      "Mathematics (Standard / Basic Options)",
      "Science (Integrated Physics, Chemistry, Biology with Practicals)",
      "Social Science (History, DP, Geography, Economics)",
      "Second Language (Hindi Course-A / Gujarati / Sanskrit)",
      "Information Technology / Artificial Intelligence"
    ],
    features: [
      "Previous 10-year question paper blueprint workshops",
      "Continuous Formative & Summative Diagnostics",
      "Special NTSE & Olympiad coaching modules",
      "Zero tolerance for academic stress — supportive mentorship"
    ],
    image: ASSET_IMAGES.libraryHall
  },
  {
    id: "senior-secondary",
    title: "Senior Secondary (Grade XI & XII - Science & Commerce)",
    badge: "Grades XI & XII",
    grades: "Grade 11 & Grade 12",
    ageGroup: "16 to 18 Years",
    description: "Specialized streams in Science and Commerce offering focused guidance for CBSE Board examinations and national competitive entrance tests (JEE, NEET, CUET, CA Foundation).",
    keyPillars: [
      "Stream Selection: Science (PCM/PCB) or Commerce",
      "Integrated Entrance Coaching Orientation (JEE / NEET / CUET)",
      "State-of-the-art specialized laboratories",
      "Alumni Career Seminars & College Placement Guidance"
    ],
    subjects: [
      "Science: Physics, Chemistry, Mathematics, Biology, English Core, Computer Science / Physical Education",
      "Commerce: Accountancy, Business Studies, Economics, Applied Mathematics / Informatics Practices, English Core",
      "Electives: Physical Education, Painting, Applied Arts"
    ],
    features: [
      "Dedicated senior faculty with extensive CBSE board evaluation experience",
      "Weekly mock tests & answer-sheet formatting clinics",
      "Individual career counseling & university application support",
      "Leadership roles in School Student Council"
    ],
    image: ASSET_IMAGES.campusBuilding
  }
];

export const CAMPUS_FACILITIES: CampusFacility[] = [
  {
    id: "main-school-building",
    name: "Architectural Campus & Smart Learning Blocks",
    category: "academic",
    shortDesc: "Modern 3-story architect-designed academic building with smart interactive classrooms, traffic park, and landscaped lawns.",
    fullDesc: "Our world-class school campus at Ankleshwar features state-of-the-art climate-controlled classrooms, digitized interactive smart boards, child-friendly security architecture, a miniature traffic park for road safety education, and vibrant outdoor play zones.",
    highlights: [
      "Digitized Smart Classrooms with CCTV monitoring",
      "Miniature Traffic Park & Safe Outdoor Play Area",
      "Expansive Landscaped Green Lawns & Courtyards",
      "Earthquake-Resistant Architecture & 24/7 Gated Security"
    ],
    image: ASSET_IMAGES.campusBuilding,
    iconName: "Building2",
    equipment: [
      "Smart Interactive LED Touchboards",
      "High-Definition 360° Surveillance CCTV",
      "Ergonomic Age-Appropriate Class Furniture",
      "Dedicated Fire & Emergency Safety Infrastructure"
    ]
  },
  {
    id: "science-composite-lab",
    name: "Advanced 3D Science & STEM Laboratories",
    category: "tech",
    shortDesc: "Equipped with research-grade apparatus, digital microscopes, 3D interactive learning screens, and certified safety eyewash stations.",
    fullDesc: "Our science laboratories bring theoretical concepts to life. Students perform individual practical experiments under certified master teachers with modern fume hoods, digital sensor kits, and Augmented Reality 3D modules powered by the Podar Innovation Center.",
    highlights: ["Individual student workstations", "3D Interactive Simulation Screen", "Automated eyewash & emergency fire safety", "Digital sensor & data logging tools"],
    image: ASSET_IMAGES.scienceLab,
    iconName: "Microscope",
    equipment: ["Binocular Compound Microscopes", "Spectrophotometers & Vernier Sensors", "3D Holographic Anatomy & Chemistry Models", "Chemical Fume Hood with Safe Neutralizers"]
  },
  {
    id: "central-library",
    name: "Knowledge Resource & Digital Media Center",
    category: "academic",
    shortDesc: "Over 6,500 curated books, periodicals, encyclopedias, and high-speed digital research terminals in a peaceful, luminous hall.",
    fullDesc: "A quiet sanctuary designed to cultivate lifelong reading habits. The library features expansive book banks covering CBSE academic reference, fiction, world literature, competitive exam preparatory materials, plus internet-connected digital research terminals.",
    highlights: ["Over 6,500 physical volumes", "Online research terminals", "Comfortable reading pods", "Regular author visits & book fairs"],
    image: ASSET_IMAGES.libraryHall,
    iconName: "BookOpen",
    equipment: ["Digitized Library Management System", "Reference Encyclopedias", "Daily Periodicals & Magazines", "E-Book Readers"]
  },
  {
    id: "sports-complex",
    name: "Multi-Sport Arena & Athletic Grounds",
    category: "sports",
    shortDesc: "Expansive outdoor playfields and indoor sports arena for football, cricket, basketball, tennis, and athletics.",
    fullDesc: "Physical fitness is integral to Podar's ethos. The school features dedicated courts for basketball, lawn tennis, badminton, standard cricket nets, football pitch, plus indoor chess, table tennis, and carrom zones coached by certified NIS trainers.",
    highlights: ["Standard Basketball Court", "Cricket practice turf nets", "Football field", "Indoor Badminton & Table Tennis hall", "NIS certified sports coaches"],
    image: ASSET_IMAGES.sportsArena,
    iconName: "Trophy",
    equipment: ["Basketball Court", "Football Goalposts", "Cricket Bowling Nets", "TT Tables & Chess Boards"]
  },
  {
    id: "grand-auditorium",
    name: "Grand Multipurpose Auditorium & Amphitheater",
    category: "academic",
    shortDesc: "Acoustically treated auditorium with motorized theatrical lighting, high-definition projection, and seating for 600+ guests.",
    fullDesc: "The cultural heartbeat of Podar World School Ankleshwar. Houses all inter-school debates, Model United Nations conferences, annual day spectacles, music recitals, and prestigious guest lecture series.",
    highlights: ["Acoustically tuned surround audio", "High-lumen laser projection screen", "Professional stage lighting rigs", "Air-conditioned seating for 600+"],
    image: ASSET_IMAGES.auditorium,
    iconName: "Theater",
    equipment: ["Multi-Channel Audio Mixer", "Cordless Shure Microphones", "Motorized Stage Curtains", "Full HD Projection System"]
  },
  {
    id: "robotics-coding-lab",
    name: "Next-Gen Robotics, AI & Coding Arena",
    category: "tech",
    shortDesc: "Hands-on robotics kits, IoT microcontrollers, 3D printers, and Python/Scratch programming workstations from Grade 3.",
    fullDesc: "Preparing students for tomorrow's technology landscape. Students learn block-based coding, circuit prototyping, drone mechanics, and machine learning fundamentals mentored by specialized STEM educators.",
    highlights: ["Lego & Arduino Robotics kits", "Raspberry Pi & IoT sensors", "3D Printing & rapid prototyping", "Python & AI logic curriculum"],
    image: ASSET_IMAGES.computerLab,
    iconName: "Cpu",
    equipment: ["Arduino & ESP32 Microcontrollers", "3D Filament Printer", "Robotic Arms & Obstacle Sensors", "High-Performance Workstations"]
  },
  {
    id: "jumbo-sensory",
    name: "Podar Jumbo Kids Multi-Sensory Zone",
    category: "early-years",
    shortDesc: "Specially engineered sensory spa, soft play arena, and role-play corners for early childhood development.",
    fullDesc: "Designed in accordance with developmental neurology, this joyful area includes sensory touch walls, kinetic sand stations, role-play market setups, water play splash pool, and gentle obstacle tracks for motor skill mastery.",
    highlights: ["Non-toxic antibacterial surfaces", "Sensory tactile exploration wall", "Mini splash pool & sand pit", "Imaginative role-play corners"],
    image: ASSET_IMAGES.jumboKids,
    iconName: "Baby",
    equipment: ["Tactile Texture Panels", "Mini Soft Play Gym", "Pretend Play Grocer & Hospital", "Musical Chimes Wall"]
  },
  {
    id: "safe-transport",
    name: "Safe Smart Bus Fleet (GPS & CCTV)",
    category: "safety",
    shortDesc: "Dedicated air-conditioned/ventilated buses with live GPS tracking, CCTV surveillance, speed regulators, and female attendants.",
    fullDesc: "Every bus route across Ankleshwar, Bharuch, and industrial corridors is monitored in real-time. Each vehicle is equipped with electronic speed governors, first aid stations, verified drivers, and trained female attendants.",
    highlights: ["Real-time GPS bus tracking", "Dual CCTV cameras inside buses", "Speed governors capped at safe limits", "Trained female attendant on every bus"],
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=900&q=80",
    iconName: "Bus",
    equipment: ["GPS Fleet Telematics", "CCTV HD Cameras", "Electronic Speed Limiter", "Fire Extinguisher & First Aid Kit"]
  },
  {
    id: "wellness-infirmary",
    name: "Student Health & Wellness Infirmary",
    category: "safety",
    shortDesc: "Equipped medical clinic with full-time qualified nurse, emergency protocols, and student counseling room.",
    fullDesc: "Student safety and mental well-being are paramount. Our infirmary provides immediate triage for minor ailments or sports injuries, regular annual health checkups, and a quiet counseling room for student guidance.",
    highlights: ["Full-time registered nurse on duty", "Emergency tie-up with multi-speciality hospital in Ankleshwar", "Annual health & eye checkups", "Professional school counselor"],
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=80",
    iconName: "HeartPulse",
    equipment: ["Emergency Oxygen Cylinder", "First Aid Triage Beds", "Blood Pressure & Pulse Oximeters", "Wheelchair & Stretchers"]
  }
];

export const DOWNLOADABLE_FORMS: DownloadableAdmissionForm[] = [
  {
    id: "form-admission-gen",
    title: "Official Student Admission Application Form 2026-27",
    category: "Admissions (All Grades)",
    fileSize: "420 KB",
    format: "PDF Document",
    description: "Standard printable admission form covering student profile, academic history, parent particulars, and language preferences.",
    requiredFor: "Playgroup to Grade XII"
  },
  {
    id: "form-sr-secondary-stream",
    title: "Senior Secondary (Grade XI-XII) Stream Selection Form",
    category: "Senior Secondary",
    fileSize: "280 KB",
    format: "PDF Document",
    description: "Stream choice declaration for Science (PCM/PCB) or Commerce with optional subjects (Computer Science, Physical Education, Applied Math).",
    requiredFor: "Grade XI & XII Applicants"
  },
  {
    id: "form-medical-history",
    title: "Student Medical Fitness & Immunization Declaration",
    category: "Health & Safety",
    fileSize: "195 KB",
    format: "PDF Document",
    description: "Mandatory health declaration covering blood group, allergies, dietary constraints, vaccination record, and family physician details.",
    requiredFor: "All Enrolling Students"
  },
  {
    id: "form-bus-requisition",
    title: "School Bus Transport Service Requisition Form",
    category: "Transportation",
    fileSize: "230 KB",
    format: "PDF Document",
    description: "Registration for GPS-monitored school bus route, designated pickup/drop stop selection, and emergency contacts.",
    requiredFor: "Transport Users (Ankleshwar / Bharuch / Suburbs)"
  },
  {
    id: "form-parent-undertaking",
    title: "Parent Code of Conduct & Fee Policy Undertaking",
    category: "Compliance & Legal",
    fileSize: "180 KB",
    format: "PDF Document",
    description: "Affidavit agreeing to school rules, CBSE attendance norms, anti-bullying policies, and fee schedule.",
    requiredFor: "All New Admissions"
  }
];

export const BUS_ROUTES: BusRoute[] = [
  {
    routeNumber: "Route 01",
    routeName: "Ankleshwar City & GIDC Prime",
    area: "Ankleshwar",
    morningPickupTime: "7:00 AM – 7:35 AM",
    afternoonDropTime: "2:05 PM – 2:40 PM",
    keyStops: ["GIDC Water Tank", "Jaldhara Chowk", "Goya Bazaar", "Station Road", "Old Ankleshwar Chokdi", "School Campus"],
    driverIncharge: "Mr. Ramesh Patel",
    busSupervisor: "Ms. Sunita Parmar",
    contactNo: "+91 72010 48000"
  },
  {
    routeNumber: "Route 02",
    routeName: "Rajpipla Road & Valia Corridor",
    area: "Ankleshwar",
    morningPickupTime: "6:50 AM – 7:30 AM",
    afternoonDropTime: "2:10 PM – 2:50 PM",
    keyStops: ["Rajpipla Chokdi", "Ganesh Nagar", "Varsha Hotel Corner", "Piramal Township", "Kosamdi", "School Campus"],
    driverIncharge: "Mr. Manoj Vasava",
    busSupervisor: "Ms. Rekha Ben",
    contactNo: "+91 72010 48000"
  },
  {
    routeNumber: "Route 03",
    routeName: "Bharuch Zadeshwar & Link Road Express",
    area: "Bharuch",
    morningPickupTime: "6:45 AM – 7:30 AM",
    afternoonDropTime: "2:15 PM – 3:00 PM",
    keyStops: ["Zadeshwar Chokdi", "Bholav Circle", "Link Road Patel Nagar", "Narmada Bridge Checkpoint", "NH-8 Bypass", "School Campus"],
    driverIncharge: "Mr. Harish Rathod",
    busSupervisor: "Ms. Geetaben",
    contactNo: "+91 72010 48000"
  },
  {
    routeNumber: "Route 04",
    routeName: "Bharuch City & Shravan Chokdi",
    area: "Bharuch",
    morningPickupTime: "6:40 AM – 7:25 AM",
    afternoonDropTime: "2:20 PM – 3:05 PM",
    keyStops: ["Shravan Chokdi", "Panchbatti", "Station Road Bharuch", "ABC Chokdi", "NH-8 Golden Bridge Point", "School Campus"],
    driverIncharge: "Mr. Pravin Solanki",
    busSupervisor: "Ms. Minakshi",
    contactNo: "+91 72010 48000"
  },
  {
    routeNumber: "Route 05",
    routeName: "Hansot & Coastal Highway Belt",
    area: "Suburban & Industrial",
    morningPickupTime: "6:30 AM – 7:25 AM",
    afternoonDropTime: "2:20 PM – 3:15 PM",
    keyStops: ["Hansot Bus Stand", "Alwa", "Sajod", "Kharod Chokdi", "Ankleshwar Bypass", "School Campus"],
    driverIncharge: "Mr. Bharatbhai",
    busSupervisor: "Ms. Bhavana",
    contactNo: "+91 72010 48000"
  },
  {
    routeNumber: "Route 06",
    routeName: "Jhagadia & Netrang Connector",
    area: "Suburban & Industrial",
    morningPickupTime: "6:25 AM – 7:20 AM",
    afternoonDropTime: "2:25 PM – 3:20 PM",
    keyStops: ["Jhagadia GIDC Gate", "Selamba Point", "Umarwada", "Valia Cross", "NH-8 Highway Gate", "School Campus"],
    driverIncharge: "Mr. Suresh Dave",
    busSupervisor: "Ms. Dakshaben",
    contactNo: "+91 72010 48000"
  }
];

export const FEE_STRUCTURE_ESTIMATES = [
  { grade: "Playgroup & Nursery (Jumbo Kids)", termFee: 18500, annualTotal: 55500, kitFee: 4200, category: "Early Years" },
  { grade: "Junior KG & Senior KG", termFee: 19500, annualTotal: 58500, kitFee: 4800, category: "Early Years" },
  { grade: "Grades I to II (Primary)", termFee: 22000, annualTotal: 66000, kitFee: 5500, category: "Primary" },
  { grade: "Grades III to V (Primary)", termFee: 24000, annualTotal: 72000, kitFee: 5800, category: "Primary" },
  { grade: "Grades VI to VIII (Middle School)", termFee: 26500, annualTotal: 79500, kitFee: 6200, category: "Middle School" },
  { grade: "Grades IX to X (Secondary CBSE)", termFee: 29000, annualTotal: 87000, kitFee: 6800, category: "Secondary" },
  { grade: "Grades XI to XII (Commerce)", termFee: 32500, annualTotal: 97500, kitFee: 7500, category: "Senior Secondary" },
  { grade: "Grades XI to XII (Science - PCM/PCB)", termFee: 35000, annualTotal: 105000, kitFee: 8500, category: "Senior Secondary" }
];

export const PUBLIC_DISCLOSURE_DATA: PublicDisclosureDoc[] = [
  {
    srNo: 1,
    documentName: "CBSE Affiliation Extension Grant Letter (Affiliation No: 430377)",
    category: "Affiliation & Legal",
    details: "Affiliation granted up to Senior Secondary level (Period: 01-04-2022 to 31-03-2027)",
    issueAuthority: "Central Board of Secondary Education (CBSE), New Delhi",
    validity: "Valid till 31-03-2027 (Renewable)",
    status: "Verified"
  },
  {
    srNo: 2,
    documentName: "State Government No Objection Certificate (NOC)",
    category: "Affiliation & Legal",
    details: "Unconditional NOC issued by Education Department, Govt. of Gujarat",
    issueAuthority: "Commissioner of Schools, Gandhinagar, Gujarat",
    validity: "Permanent",
    status: "Verified"
  },
  {
    srNo: 3,
    documentName: "Trust Registration Certificate (Saroj Ganesh Podar Trust)",
    category: "Affiliation & Legal",
    details: "Registered Public Educational Trust governing Podar World School Ankleshwar",
    issueAuthority: "Charity Commissioner, Government of Maharashtra & Gujarat",
    validity: "Perpetual",
    status: "Verified"
  },
  {
    srNo: 4,
    documentName: "Building Safety Certificate (National Building Code NBC Compliance)",
    category: "Building & Safety",
    details: "Structural stability certified by Executive Engineer, Roads & Buildings Dept.",
    issueAuthority: "Executive Engineer, R&B Division, Bharuch",
    validity: "Certified 2026-2029",
    status: "Verified"
  },
  {
    srNo: 5,
    documentName: "Fire Safety Certificate (Fire NOC)",
    category: "Building & Safety",
    details: "Comprehensive firefighting network, emergency exits, hose reels, and smoke alarms",
    issueAuthority: "Chief Fire Officer, Ankleshwar Notified Area Authority (GIDC)",
    validity: "Annual Renewal Certified",
    status: "Verified"
  },
  {
    srNo: 6,
    documentName: "Safe Drinking Water & Sanitary Condition Certificate",
    category: "Building & Safety",
    details: "Water tested 100% potable and chemical-free; hygienic sanitization on all floors",
    issueAuthority: "Chief District Health Officer (CDHO), Bharuch District Panchayat",
    validity: "Valid for Current Session",
    status: "Verified"
  },
  {
    srNo: 7,
    documentName: "Fee Structure Approved by District Fee Regulatory Committee (FRC)",
    category: "Academic & Results",
    details: "100% transparent fee schedule adhering to Gujarat FRC norms with zero hidden levies",
    issueAuthority: "Fee Regulatory Committee (Surat / Bharuch Zone)",
    validity: "Approved 2026-27",
    status: "Active"
  },
  {
    srNo: 8,
    documentName: "Annual Academic Calendar & Student Strength Declaration",
    category: "Academic & Results",
    details: "Full list of working days, instructional hours, examination dates, and co-curriculars",
    issueAuthority: "Podar Innovation Center / CBSE New Delhi",
    validity: "Session 2026-27",
    status: "Active"
  },
  {
    srNo: 9,
    documentName: "School Management Committee (SMC) & Parent Teacher Association (PTA)",
    category: "Staff & Infrastructure",
    details: "Democratic composition consisting of educationists, parents, teachers, and board representatives",
    issueAuthority: "PWS Ankleshwar Governing Body",
    validity: "Active Committee 2026-27",
    status: "Active"
  },
  {
    srNo: 10,
    documentName: "Self Certification by Principal & School Trust",
    category: "Staff & Infrastructure",
    details: "Mandatory declaration confirming compliance with all CBSE bye-laws and teacher salary norms",
    issueAuthority: "Principal & Trustee, Podar World School Ankleshwar",
    validity: "Current",
    status: "Verified"
  }
];

export const SCHOOL_NOTICES: NoticeItem[] = [
  {
    id: "n-1",
    title: "Admissions Open for Academic Year 2026-27 (Playgroup to Grade XII)",
    date: "Current Session 2026-27",
    category: "Admissions",
    description: "Online registration and campus counseling are underway. Parents are requested to book an interactive slot early to ensure seat availability in desired streams.",
    isImportant: true
  },
  {
    id: "n-2",
    title: "National Canva Education Innovation Challenge Award Winners",
    date: "August 2026",
    category: "Academic",
    description: "Congratulations to our students and educators for securing top honours in national digital design and creative AI presentations.",
    isImportant: false
  },
  {
    id: "n-3",
    title: "Annual Sports Meet & Inter-House Athletic Championship",
    date: "Upcoming Event",
    category: "Events",
    description: "Inter-house track and field events, football tournament, and basketball championship will commence next month on campus sports grounds.",
    isImportant: true
  },
  {
    id: "n-4",
    title: "CBSE Class X & XII Periodic Assessment Schedule Released",
    date: "Academic Circular",
    category: "Examinations",
    description: "Detailed syllabus blueprint and timetable for Periodic Assessment II have been uploaded to the student portal.",
    isImportant: false
  },
  {
    id: "n-5",
    title: "Green Earth Plantation & Zero Waste Campus Drive (Ahimsa & Seva)",
    date: "Eco Club Initiative",
    category: "Circulars",
    description: "Students of Grades IV to IX participated in planting 250+ native saplings and distributed reusable cloth bags across Ankleshwar.",
    isImportant: false
  }
];

export const FAQ_DATA: FaqItem[] = [
  {
    question: "What is the CBSE Affiliation status and school code for Podar World School Ankleshwar?",
    answer: "Podar World School Ankleshwar is officially affiliated with the Central Board of Secondary Education (CBSE), New Delhi up to the Senior Secondary Level (+2) with Affiliation No. 430377 and School Code 10373.",
    category: "CBSE Board"
  },
  {
    question: "What grades and streams are offered at the Ankleshwar campus?",
    answer: "We offer complete education from early childhood to high school: Podar Jumbo Kids (Playgroup, Nursery, Jr. KG, Sr. KG), Primary (Grades I-V), Middle School (Grades VI-VIII), Secondary (Grades IX-X), and Senior Secondary (Grades XI-XII) with Science (PCM/PCB) and Commerce streams.",
    category: "Academics"
  },
  {
    question: "What is the admission procedure for the 2026-27 academic session?",
    answer: "Parents can complete the online application on this portal or visit the school campus near Rajpipla Cross Road, NH-8 Ankleshwar. You will need the child's birth certificate, Aadhaar card, past report cards, and 3 passport photographs. The admission team schedules a friendly interaction, and no donation/capitation fees are ever charged.",
    category: "Admissions"
  },
  {
    question: "What are the school timings for different sections?",
    answer: "Pre-Primary (Podar Jumbo Kids) operates from 8:30 AM to 12:30 PM (Monday to Friday). Primary and Secondary classes (Grades 1 to 10) run from 7:45 AM to 1:50 PM (Monday to Saturday). Senior Secondary (Grades 11 and 12) operates from 7:45 AM to 2:15 PM.",
    category: "Academics"
  },
  {
    question: "What transport and bus safety measures are in place?",
    answer: "Our school operates a fleet of modern buses equipped with real-time GPS telematics, dual interior CCTV cameras, electronic speed governors capped at safe speeds, first-aid kits, and mandatory trained female bus attendants on every single route across Ankleshwar, Bharuch, Valia, and Hansot.",
    category: "Transport"
  },
  {
    question: "What makes the Podar Innovation Center (PIC) curriculum unique?",
    answer: "The Podar Innovation Center (established 2008) powers our curriculum with 3D interactive visual learning, Augmented Reality (AR) science modules, AI and robotics from Grade 3, Money Smart School financial literacy, and a holistic blend of sports, performing arts, and life values.",
    category: "Academics"
  },
  {
    question: "Does the school accept donations or capitation fees?",
    answer: "Strictly NO. The Podar Education Network follows a 100% transparent merit-and-interaction-based admission policy with zero donations, zero deposits, and no intermediaries permitted.",
    category: "Admissions"
  },
  {
    question: "How can parents schedule a physical campus tour or meet the Principal?",
    answer: "You can book an appointment directly through the interactive 'Schedule a Campus Visit' button on this website, email principal.ankleshwar@podar.org, or call our admissions hotline at +91 72010 48000 / +91 72010 49000 during office hours (8:00 AM to 4:00 PM).",
    category: "Facilities"
  }
];

export const REQUIRED_ADMISSION_DOCS = [
  { name: "Birth Certificate", desc: "Attested photocopy from Municipal Corporation / Gram Panchayat (Original for verification)", icon: "FileText", required: true },
  { name: "Aadhaar Card", desc: "Photocopy of student's and both parents' Aadhaar card", icon: "CreditCard", required: true },
  { name: "Previous School Report Card", desc: "Photocopy of the latest progress report card from the current/previous school", icon: "Award", required: true },
  { name: "School Leaving / Transfer Certificate", desc: "Original TC/LC countersigned by competent educational authority (for Grade II and above)", icon: "FileCheck", required: true },
  { name: "UDISE / PEN Number", desc: "Student Permanent Education Number (PEN) from previous registered school", icon: "Hash", required: true },
  { name: "Passport-size Photographs", desc: "3 recent colored passport-size photographs of student & 1 of each parent", icon: "Camera", required: true },
  { name: "Proof of Residential Address", desc: "Electricity bill, ration card, passport, or registered rent agreement", icon: "Home", required: true },
  { name: "Medical Fitness & Blood Group", desc: "Certified by registered medical practitioner on school's medical format", icon: "HeartPulse", required: false }
];

export const INITIAL_FEEDBACK_DATA: FeedbackSubmission[] = [
  {
    id: "PWS-FB-2026-104",
    name: "Dr. Sandeep Mehta",
    role: "Parent",
    category: "Academics",
    rating: 5,
    message: "The 3D interactive science classes and regular teacher updates have made a remarkable difference in my son's conceptual clarity. The faculty is approachable and caring.",
    timestamp: "2 days ago",
    status: "Resolved",
    resolutionNotes: "Thank you for the warm words! Shared with the Science Department."
  },
  {
    id: "PWS-FB-2026-098",
    name: "Pooja Shah",
    role: "Parent",
    category: "Bus & Transport",
    rating: 5,
    message: "The live GPS bus tracking app gives us complete peace of mind every morning. The female bus attendant on Route 03 (Bharuch) is very attentive.",
    timestamp: "1 week ago",
    status: "Resolved",
    resolutionNotes: "Noted with appreciation. Our transport safety team was felicitated."
  },
  {
    id: "PWS-FB-2026-085",
    name: "Rajeshwar Vasava",
    role: "Prospective Parent",
    category: "Infrastructure & Safety",
    rating: 5,
    message: "Visited the campus for Grade 6 admission inquiry. The sports ground, clean labs, and warm reception by the admissions team were outstanding.",
    timestamp: "2 weeks ago",
    status: "Resolved",
    resolutionNotes: "Admission counseling successfully completed."
  }
];

export const DOWNLOADABLE_ADMISSION_FORMS: DownloadableAdmissionForm[] = [
  {
    id: "form-01",
    title: "Official Student Registration & Admission Form (2026-27)",
    category: "Application",
    fileSize: "1.4 MB",
    format: "PDF Document",
    description: "Standard offline application form for Pre-Primary, Primary, Middle, and Senior Secondary admissions at PWS Ankleshwar.",
    requiredFor: "All Grades (Playgroup to Grade XII)"
  },
  {
    id: "form-02",
    title: "Student Medical History & Immunization Record Form",
    category: "Health & Safety",
    fileSize: "680 KB",
    format: "PDF Document",
    description: "Mandatory medical history record to be certified by a registered pediatrician/physician prior to orientation.",
    requiredFor: "All Newly Admitted Students"
  },
  {
    id: "form-03",
    title: "GPS Smart Bus Service & Route Undertaking Form",
    category: "Transport",
    fileSize: "820 KB",
    format: "PDF Document",
    description: "Opt-in form for school bus transportation covering Ankleshwar, Bharuch, and nearby industrial zones.",
    requiredFor: "Bus Transport Opt-in"
  },
  {
    id: "form-04",
    title: "Senior Secondary (Grades XI & XII) Subject Stream Selector",
    category: "Academic",
    fileSize: "950 KB",
    format: "PDF Document",
    description: "Elective subject combination form for Science (PCM/PCB) and Commerce streams with CUET/JEE/NEET coaching preferences.",
    requiredFor: "Grades 11 & 12 Applicants"
  },
  {
    id: "form-05",
    title: "Document Verification Checklist & Undertaking",
    category: "Verification",
    fileSize: "510 KB",
    format: "PDF Document",
    description: "Complete list of required documents, photocopy guidelines, and parent affidavit format.",
    requiredFor: "Final Admission Formalities"
  }
];

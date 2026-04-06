export const departments = [
  { id: 'cse', name: 'Computer Science & Engineering', short: 'CSE', icon: '💻', color: 'hsl(215, 80%, 48%)' },
  { id: 'it', name: 'Information Technology', short: 'IT', icon: '🌐', color: 'hsl(175, 55%, 42%)' },
  { id: 'ece', name: 'Electronics & Communication', short: 'ECE', icon: '📡', color: 'hsl(265, 60%, 55%)' },
  { id: 'eee', name: 'Electrical & Electronics', short: 'EEE', icon: '⚡', color: 'hsl(38, 92%, 50%)' },
  { id: 'bt', name: 'Biotechnology', short: 'BT', icon: '🧬', color: 'hsl(150, 60%, 42%)' },
  { id: 'aids', name: 'AI & Data Science', short: 'AIDS', icon: '🤖', color: 'hsl(0, 72%, 55%)' },
  { id: 'aiml', name: 'AI & Machine Learning', short: 'AIML', icon: '🧠', color: 'hsl(280, 65%, 50%)' },
  { id: 'ct', name: 'Computer Technology', short: 'CT', icon: '🖥️', color: 'hsl(200, 80%, 50%)' },
];

export const years = [
  { id: 1, name: 'I Year', label: 'First Year' },
  { id: 2, name: 'II Year', label: 'Second Year' },
  { id: 3, name: 'III Year', label: 'Third Year' },
  { id: 4, name: 'IV Year', label: 'Fourth Year' },
];

// Engineering subjects per department per semester
export interface Subject {
  code: string;
  name: string;
  credits: number;
  type: 'theory' | 'lab' | 'elective';
}

export const departmentSubjects: Record<string, Record<number, Subject[]>> = {
  cse: {
    1: [
      { code: 'MA101', name: 'Engineering Mathematics I', credits: 4, type: 'theory' },
      { code: 'PH101', name: 'Engineering Physics', credits: 3, type: 'theory' },
      { code: 'CS101', name: 'Programming in C', credits: 3, type: 'theory' },
      { code: 'CS101L', name: 'C Programming Lab', credits: 2, type: 'lab' },
      { code: 'EE101', name: 'Basic Electrical Engineering', credits: 3, type: 'theory' },
      { code: 'EN101', name: 'Technical English', credits: 2, type: 'theory' },
    ],
    2: [
      { code: 'MA201', name: 'Engineering Mathematics II', credits: 4, type: 'theory' },
      { code: 'CH201', name: 'Engineering Chemistry', credits: 3, type: 'theory' },
      { code: 'CS201', name: 'Data Structures', credits: 3, type: 'theory' },
      { code: 'CS201L', name: 'Data Structures Lab', credits: 2, type: 'lab' },
      { code: 'CS202', name: 'Digital Logic Design', credits: 3, type: 'theory' },
      { code: 'ME201', name: 'Engineering Graphics', credits: 2, type: 'theory' },
    ],
    3: [
      { code: 'MA301', name: 'Discrete Mathematics', credits: 4, type: 'theory' },
      { code: 'CS301', name: 'Object Oriented Programming', credits: 3, type: 'theory' },
      { code: 'CS302', name: 'Computer Organization', credits: 3, type: 'theory' },
      { code: 'CS303', name: 'Database Management Systems', credits: 3, type: 'theory' },
      { code: 'CS303L', name: 'DBMS Lab', credits: 2, type: 'lab' },
      { code: 'CS301L', name: 'OOP Lab', credits: 2, type: 'lab' },
    ],
    4: [
      { code: 'MA401', name: 'Probability & Statistics', credits: 4, type: 'theory' },
      { code: 'CS401', name: 'Operating Systems', credits: 3, type: 'theory' },
      { code: 'CS402', name: 'Design & Analysis of Algorithms', credits: 3, type: 'theory' },
      { code: 'CS403', name: 'Software Engineering', credits: 3, type: 'theory' },
      { code: 'CS401L', name: 'OS Lab', credits: 2, type: 'lab' },
      { code: 'CS404', name: 'Theory of Computation', credits: 3, type: 'theory' },
    ],
    5: [
      { code: 'CS501', name: 'Computer Networks', credits: 3, type: 'theory' },
      { code: 'CS502', name: 'Compiler Design', credits: 3, type: 'theory' },
      { code: 'CS503', name: 'Machine Learning', credits: 3, type: 'theory' },
      { code: 'CS504', name: 'Web Technologies', credits: 3, type: 'theory' },
      { code: 'CS504L', name: 'Web Tech Lab', credits: 2, type: 'lab' },
      { code: 'CSE01', name: 'Professional Elective I', credits: 3, type: 'elective' },
    ],
    6: [
      { code: 'CS601', name: 'Artificial Intelligence', credits: 3, type: 'theory' },
      { code: 'CS602', name: 'Cryptography & Network Security', credits: 3, type: 'theory' },
      { code: 'CS603', name: 'Cloud Computing', credits: 3, type: 'theory' },
      { code: 'CS604', name: 'Data Mining', credits: 3, type: 'theory' },
      { code: 'CS601L', name: 'AI Lab', credits: 2, type: 'lab' },
      { code: 'CSE02', name: 'Professional Elective II', credits: 3, type: 'elective' },
    ],
    7: [
      { code: 'CS701', name: 'Deep Learning', credits: 3, type: 'theory' },
      { code: 'CS702', name: 'Big Data Analytics', credits: 3, type: 'theory' },
      { code: 'CS703', name: 'Internet of Things', credits: 3, type: 'theory' },
      { code: 'CSE03', name: 'Open Elective I', credits: 3, type: 'elective' },
      { code: 'CS701L', name: 'Project Phase I', credits: 4, type: 'lab' },
    ],
    8: [
      { code: 'CSE04', name: 'Open Elective II', credits: 3, type: 'elective' },
      { code: 'CS801L', name: 'Project Phase II', credits: 8, type: 'lab' },
      { code: 'CS802', name: 'Professional Ethics', credits: 2, type: 'theory' },
    ],
  },
  it: {
    1: [
      { code: 'MA101', name: 'Engineering Mathematics I', credits: 4, type: 'theory' },
      { code: 'PH101', name: 'Engineering Physics', credits: 3, type: 'theory' },
      { code: 'IT101', name: 'Programming Fundamentals', credits: 3, type: 'theory' },
      { code: 'IT101L', name: 'Programming Lab', credits: 2, type: 'lab' },
      { code: 'EE101', name: 'Basic Electrical Engineering', credits: 3, type: 'theory' },
      { code: 'EN101', name: 'Technical English', credits: 2, type: 'theory' },
    ],
    2: [
      { code: 'MA201', name: 'Engineering Mathematics II', credits: 4, type: 'theory' },
      { code: 'CH201', name: 'Engineering Chemistry', credits: 3, type: 'theory' },
      { code: 'IT201', name: 'Data Structures & Algorithms', credits: 3, type: 'theory' },
      { code: 'IT201L', name: 'DSA Lab', credits: 2, type: 'lab' },
      { code: 'IT202', name: 'Digital Electronics', credits: 3, type: 'theory' },
      { code: 'IT203', name: 'Discrete Mathematics', credits: 3, type: 'theory' },
    ],
    3: [
      { code: 'IT301', name: 'Java Programming', credits: 3, type: 'theory' },
      { code: 'IT302', name: 'Computer Networks', credits: 3, type: 'theory' },
      { code: 'IT303', name: 'Database Systems', credits: 3, type: 'theory' },
      { code: 'IT303L', name: 'Database Lab', credits: 2, type: 'lab' },
      { code: 'IT301L', name: 'Java Lab', credits: 2, type: 'lab' },
      { code: 'IT304', name: 'Operating Systems', credits: 3, type: 'theory' },
    ],
    4: [
      { code: 'IT401', name: 'Software Engineering', credits: 3, type: 'theory' },
      { code: 'IT402', name: 'Web Development', credits: 3, type: 'theory' },
      { code: 'IT403', name: 'Information Security', credits: 3, type: 'theory' },
      { code: 'IT402L', name: 'Web Dev Lab', credits: 2, type: 'lab' },
      { code: 'IT404', name: 'Object Oriented Analysis & Design', credits: 3, type: 'theory' },
      { code: 'MA401', name: 'Probability & Statistics', credits: 4, type: 'theory' },
    ],
    5: [
      { code: 'IT501', name: 'Cloud Computing', credits: 3, type: 'theory' },
      { code: 'IT502', name: 'Mobile Application Development', credits: 3, type: 'theory' },
      { code: 'IT503', name: 'Data Science', credits: 3, type: 'theory' },
      { code: 'IT502L', name: 'Mobile App Lab', credits: 2, type: 'lab' },
      { code: 'ITE01', name: 'Professional Elective I', credits: 3, type: 'elective' },
      { code: 'IT504', name: 'Software Testing', credits: 3, type: 'theory' },
    ],
    6: [
      { code: 'IT601', name: 'Machine Learning', credits: 3, type: 'theory' },
      { code: 'IT602', name: 'DevOps Engineering', credits: 3, type: 'theory' },
      { code: 'IT603', name: 'Blockchain Technology', credits: 3, type: 'theory' },
      { code: 'IT601L', name: 'ML Lab', credits: 2, type: 'lab' },
      { code: 'ITE02', name: 'Professional Elective II', credits: 3, type: 'elective' },
      { code: 'IT604', name: 'Cyber Security', credits: 3, type: 'theory' },
    ],
    7: [
      { code: 'IT701', name: 'IoT & Edge Computing', credits: 3, type: 'theory' },
      { code: 'IT702', name: 'Natural Language Processing', credits: 3, type: 'theory' },
      { code: 'ITE03', name: 'Open Elective I', credits: 3, type: 'elective' },
      { code: 'IT701L', name: 'Project Phase I', credits: 4, type: 'lab' },
    ],
    8: [
      { code: 'ITE04', name: 'Open Elective II', credits: 3, type: 'elective' },
      { code: 'IT801L', name: 'Project Phase II', credits: 8, type: 'lab' },
      { code: 'IT802', name: 'Professional Ethics', credits: 2, type: 'theory' },
    ],
  },
  ece: {
    1: [
      { code: 'MA101', name: 'Engineering Mathematics I', credits: 4, type: 'theory' },
      { code: 'PH101', name: 'Engineering Physics', credits: 3, type: 'theory' },
      { code: 'EC101', name: 'Basic Electronics', credits: 3, type: 'theory' },
      { code: 'EC101L', name: 'Electronics Lab', credits: 2, type: 'lab' },
      { code: 'CS101', name: 'Programming in C', credits: 3, type: 'theory' },
      { code: 'EN101', name: 'Technical English', credits: 2, type: 'theory' },
    ],
    2: [
      { code: 'MA201', name: 'Engineering Mathematics II', credits: 4, type: 'theory' },
      { code: 'EC201', name: 'Circuit Theory', credits: 3, type: 'theory' },
      { code: 'EC202', name: 'Signals & Systems', credits: 3, type: 'theory' },
      { code: 'EC203', name: 'Electronic Devices', credits: 3, type: 'theory' },
      { code: 'EC201L', name: 'Circuit Lab', credits: 2, type: 'lab' },
      { code: 'CH201', name: 'Engineering Chemistry', credits: 3, type: 'theory' },
    ],
    3: [
      { code: 'EC301', name: 'Analog Communication', credits: 3, type: 'theory' },
      { code: 'EC302', name: 'Digital Signal Processing', credits: 3, type: 'theory' },
      { code: 'EC303', name: 'Microprocessors', credits: 3, type: 'theory' },
      { code: 'EC303L', name: 'Microprocessor Lab', credits: 2, type: 'lab' },
      { code: 'EC304', name: 'Electromagnetic Theory', credits: 3, type: 'theory' },
      { code: 'EC305', name: 'Linear Integrated Circuits', credits: 3, type: 'theory' },
    ],
    4: [
      { code: 'EC401', name: 'Digital Communication', credits: 3, type: 'theory' },
      { code: 'EC402', name: 'VLSI Design', credits: 3, type: 'theory' },
      { code: 'EC403', name: 'Control Systems', credits: 3, type: 'theory' },
      { code: 'EC402L', name: 'VLSI Lab', credits: 2, type: 'lab' },
      { code: 'EC404', name: 'Antenna & Wave Propagation', credits: 3, type: 'theory' },
      { code: 'MA401', name: 'Probability & Random Processes', credits: 4, type: 'theory' },
    ],
    5: [
      { code: 'EC501', name: 'Wireless Communication', credits: 3, type: 'theory' },
      { code: 'EC502', name: 'Embedded Systems', credits: 3, type: 'theory' },
      { code: 'EC503', name: 'Optical Communication', credits: 3, type: 'theory' },
      { code: 'EC502L', name: 'Embedded Systems Lab', credits: 2, type: 'lab' },
      { code: 'ECE01', name: 'Professional Elective I', credits: 3, type: 'elective' },
    ],
    6: [
      { code: 'EC601', name: 'Satellite Communication', credits: 3, type: 'theory' },
      { code: 'EC602', name: 'Radar Engineering', credits: 3, type: 'theory' },
      { code: 'EC603', name: 'Image Processing', credits: 3, type: 'theory' },
      { code: 'EC601L', name: 'Communication Lab', credits: 2, type: 'lab' },
      { code: 'ECE02', name: 'Professional Elective II', credits: 3, type: 'elective' },
    ],
    7: [
      { code: 'EC701', name: 'Robotics', credits: 3, type: 'theory' },
      { code: 'ECE03', name: 'Open Elective I', credits: 3, type: 'elective' },
      { code: 'EC701L', name: 'Project Phase I', credits: 4, type: 'lab' },
    ],
    8: [
      { code: 'ECE04', name: 'Open Elective II', credits: 3, type: 'elective' },
      { code: 'EC801L', name: 'Project Phase II', credits: 8, type: 'lab' },
      { code: 'EC802', name: 'Professional Ethics', credits: 2, type: 'theory' },
    ],
  },
  eee: {
    1: [
      { code: 'MA101', name: 'Engineering Mathematics I', credits: 4, type: 'theory' },
      { code: 'PH101', name: 'Engineering Physics', credits: 3, type: 'theory' },
      { code: 'EE101', name: 'Circuit Analysis', credits: 3, type: 'theory' },
      { code: 'EE101L', name: 'Circuits Lab', credits: 2, type: 'lab' },
      { code: 'CS101', name: 'Programming in C', credits: 3, type: 'theory' },
      { code: 'EN101', name: 'Technical English', credits: 2, type: 'theory' },
    ],
    2: [
      { code: 'MA201', name: 'Engineering Mathematics II', credits: 4, type: 'theory' },
      { code: 'EE201', name: 'Electrical Machines I', credits: 3, type: 'theory' },
      { code: 'EE202', name: 'Electromagnetic Fields', credits: 3, type: 'theory' },
      { code: 'EE203', name: 'Measurements & Instrumentation', credits: 3, type: 'theory' },
      { code: 'EE201L', name: 'Machines Lab', credits: 2, type: 'lab' },
      { code: 'CH201', name: 'Engineering Chemistry', credits: 3, type: 'theory' },
    ],
    3: [
      { code: 'EE301', name: 'Electrical Machines II', credits: 3, type: 'theory' },
      { code: 'EE302', name: 'Power Systems I', credits: 3, type: 'theory' },
      { code: 'EE303', name: 'Control Systems', credits: 3, type: 'theory' },
      { code: 'EE304', name: 'Power Electronics', credits: 3, type: 'theory' },
      { code: 'EE303L', name: 'Control Systems Lab', credits: 2, type: 'lab' },
      { code: 'EE304L', name: 'Power Electronics Lab', credits: 2, type: 'lab' },
    ],
    4: [
      { code: 'EE401', name: 'Power Systems II', credits: 3, type: 'theory' },
      { code: 'EE402', name: 'Digital Signal Processing', credits: 3, type: 'theory' },
      { code: 'EE403', name: 'Microprocessors', credits: 3, type: 'theory' },
      { code: 'EE401L', name: 'Power Systems Lab', credits: 2, type: 'lab' },
      { code: 'EE404', name: 'Transmission & Distribution', credits: 3, type: 'theory' },
      { code: 'MA401', name: 'Numerical Methods', credits: 4, type: 'theory' },
    ],
    5: [
      { code: 'EE501', name: 'High Voltage Engineering', credits: 3, type: 'theory' },
      { code: 'EE502', name: 'Renewable Energy Systems', credits: 3, type: 'theory' },
      { code: 'EE503', name: 'Electric Drives', credits: 3, type: 'theory' },
      { code: 'EE502L', name: 'Renewable Energy Lab', credits: 2, type: 'lab' },
      { code: 'EEE01', name: 'Professional Elective I', credits: 3, type: 'elective' },
    ],
    6: [
      { code: 'EE601', name: 'Power System Protection', credits: 3, type: 'theory' },
      { code: 'EE602', name: 'Smart Grid Technology', credits: 3, type: 'theory' },
      { code: 'EE603', name: 'Embedded Systems', credits: 3, type: 'theory' },
      { code: 'EE601L', name: 'Protection Lab', credits: 2, type: 'lab' },
      { code: 'EEE02', name: 'Professional Elective II', credits: 3, type: 'elective' },
    ],
    7: [
      { code: 'EE701', name: 'Power Quality', credits: 3, type: 'theory' },
      { code: 'EEE03', name: 'Open Elective I', credits: 3, type: 'elective' },
      { code: 'EE701L', name: 'Project Phase I', credits: 4, type: 'lab' },
    ],
    8: [
      { code: 'EEE04', name: 'Open Elective II', credits: 3, type: 'elective' },
      { code: 'EE801L', name: 'Project Phase II', credits: 8, type: 'lab' },
      { code: 'EE802', name: 'Professional Ethics', credits: 2, type: 'theory' },
    ],
  },
  bt: {
    1: [
      { code: 'MA101', name: 'Engineering Mathematics I', credits: 4, type: 'theory' },
      { code: 'PH101', name: 'Engineering Physics', credits: 3, type: 'theory' },
      { code: 'BT101', name: 'Introduction to Biotechnology', credits: 3, type: 'theory' },
      { code: 'BT101L', name: 'Biology Lab', credits: 2, type: 'lab' },
      { code: 'CH101', name: 'Chemistry for Biotechnology', credits: 3, type: 'theory' },
      { code: 'EN101', name: 'Technical English', credits: 2, type: 'theory' },
    ],
    2: [
      { code: 'MA201', name: 'Engineering Mathematics II', credits: 4, type: 'theory' },
      { code: 'BT201', name: 'Biochemistry', credits: 3, type: 'theory' },
      { code: 'BT202', name: 'Cell Biology', credits: 3, type: 'theory' },
      { code: 'BT203', name: 'Microbiology', credits: 3, type: 'theory' },
      { code: 'BT201L', name: 'Biochemistry Lab', credits: 2, type: 'lab' },
      { code: 'CS101', name: 'Programming in C', credits: 3, type: 'theory' },
    ],
    3: [
      { code: 'BT301', name: 'Genetics', credits: 3, type: 'theory' },
      { code: 'BT302', name: 'Molecular Biology', credits: 3, type: 'theory' },
      { code: 'BT303', name: 'Bioprocess Engineering', credits: 3, type: 'theory' },
      { code: 'BT303L', name: 'Bioprocess Lab', credits: 2, type: 'lab' },
      { code: 'BT304', name: 'Immunology', credits: 3, type: 'theory' },
      { code: 'BT305', name: 'Bioinformatics', credits: 3, type: 'theory' },
    ],
    4: [
      { code: 'BT401', name: 'Genetic Engineering', credits: 3, type: 'theory' },
      { code: 'BT402', name: 'Environmental Biotechnology', credits: 3, type: 'theory' },
      { code: 'BT403', name: 'Downstream Processing', credits: 3, type: 'theory' },
      { code: 'BT401L', name: 'Genetic Engineering Lab', credits: 2, type: 'lab' },
      { code: 'BT404', name: 'Enzyme Technology', credits: 3, type: 'theory' },
      { code: 'MA401', name: 'Biostatistics', credits: 4, type: 'theory' },
    ],
    5: [
      { code: 'BT501', name: 'Animal Biotechnology', credits: 3, type: 'theory' },
      { code: 'BT502', name: 'Plant Biotechnology', credits: 3, type: 'theory' },
      { code: 'BT503', name: 'Pharmaceutical Biotechnology', credits: 3, type: 'theory' },
      { code: 'BT502L', name: 'Plant Biotech Lab', credits: 2, type: 'lab' },
      { code: 'BTE01', name: 'Professional Elective I', credits: 3, type: 'elective' },
    ],
    6: [
      { code: 'BT601', name: 'Food Biotechnology', credits: 3, type: 'theory' },
      { code: 'BT602', name: 'Nanobiotechnology', credits: 3, type: 'theory' },
      { code: 'BT603', name: 'Biomedical Engineering', credits: 3, type: 'theory' },
      { code: 'BT601L', name: 'Food Biotech Lab', credits: 2, type: 'lab' },
      { code: 'BTE02', name: 'Professional Elective II', credits: 3, type: 'elective' },
    ],
    7: [
      { code: 'BT701', name: 'IPR & Biosafety', credits: 3, type: 'theory' },
      { code: 'BTE03', name: 'Open Elective I', credits: 3, type: 'elective' },
      { code: 'BT701L', name: 'Project Phase I', credits: 4, type: 'lab' },
    ],
    8: [
      { code: 'BTE04', name: 'Open Elective II', credits: 3, type: 'elective' },
      { code: 'BT801L', name: 'Project Phase II', credits: 8, type: 'lab' },
      { code: 'BT802', name: 'Professional Ethics', credits: 2, type: 'theory' },
    ],
  },
  aids: {
    1: [
      { code: 'MA101', name: 'Engineering Mathematics I', credits: 4, type: 'theory' },
      { code: 'PH101', name: 'Engineering Physics', credits: 3, type: 'theory' },
      { code: 'AD101', name: 'Python Programming', credits: 3, type: 'theory' },
      { code: 'AD101L', name: 'Python Lab', credits: 2, type: 'lab' },
      { code: 'AD102', name: 'Intro to Data Science', credits: 3, type: 'theory' },
      { code: 'EN101', name: 'Technical English', credits: 2, type: 'theory' },
    ],
    2: [
      { code: 'MA201', name: 'Engineering Mathematics II', credits: 4, type: 'theory' },
      { code: 'AD201', name: 'Data Structures', credits: 3, type: 'theory' },
      { code: 'AD202', name: 'Statistics for Data Science', credits: 3, type: 'theory' },
      { code: 'AD201L', name: 'Data Structures Lab', credits: 2, type: 'lab' },
      { code: 'AD203', name: 'Linear Algebra', credits: 3, type: 'theory' },
      { code: 'CH201', name: 'Engineering Chemistry', credits: 3, type: 'theory' },
    ],
    3: [
      { code: 'AD301', name: 'Machine Learning', credits: 3, type: 'theory' },
      { code: 'AD302', name: 'Database Systems', credits: 3, type: 'theory' },
      { code: 'AD303', name: 'Data Visualization', credits: 3, type: 'theory' },
      { code: 'AD301L', name: 'ML Lab', credits: 2, type: 'lab' },
      { code: 'AD304', name: 'Algorithms', credits: 3, type: 'theory' },
      { code: 'AD305', name: 'Optimization Techniques', credits: 3, type: 'theory' },
    ],
    4: [
      { code: 'AD401', name: 'Deep Learning', credits: 3, type: 'theory' },
      { code: 'AD402', name: 'Natural Language Processing', credits: 3, type: 'theory' },
      { code: 'AD403', name: 'Big Data Analytics', credits: 3, type: 'theory' },
      { code: 'AD401L', name: 'Deep Learning Lab', credits: 2, type: 'lab' },
      { code: 'AD404', name: 'Computer Vision', credits: 3, type: 'theory' },
      { code: 'MA401', name: 'Probability & Stochastic Process', credits: 4, type: 'theory' },
    ],
    5: [
      { code: 'AD501', name: 'Reinforcement Learning', credits: 3, type: 'theory' },
      { code: 'AD502', name: 'Cloud & Distributed Computing', credits: 3, type: 'theory' },
      { code: 'AD503', name: 'Data Engineering', credits: 3, type: 'theory' },
      { code: 'AD501L', name: 'RL Lab', credits: 2, type: 'lab' },
      { code: 'ADE01', name: 'Professional Elective I', credits: 3, type: 'elective' },
    ],
    6: [
      { code: 'AD601', name: 'Generative AI', credits: 3, type: 'theory' },
      { code: 'AD602', name: 'Time Series Analysis', credits: 3, type: 'theory' },
      { code: 'AD603', name: 'MLOps', credits: 3, type: 'theory' },
      { code: 'AD601L', name: 'Gen AI Lab', credits: 2, type: 'lab' },
      { code: 'ADE02', name: 'Professional Elective II', credits: 3, type: 'elective' },
    ],
    7: [
      { code: 'AD701', name: 'AI Ethics & Governance', credits: 3, type: 'theory' },
      { code: 'ADE03', name: 'Open Elective I', credits: 3, type: 'elective' },
      { code: 'AD701L', name: 'Project Phase I', credits: 4, type: 'lab' },
    ],
    8: [
      { code: 'ADE04', name: 'Open Elective II', credits: 3, type: 'elective' },
      { code: 'AD801L', name: 'Project Phase II', credits: 8, type: 'lab' },
      { code: 'AD802', name: 'Professional Ethics', credits: 2, type: 'theory' },
    ],
  },
  aiml: {
    1: [
      { code: 'MA101', name: 'Engineering Mathematics I', credits: 4, type: 'theory' },
      { code: 'PH101', name: 'Engineering Physics', credits: 3, type: 'theory' },
      { code: 'AM101', name: 'Python for AI', credits: 3, type: 'theory' },
      { code: 'AM101L', name: 'Python Lab', credits: 2, type: 'lab' },
      { code: 'AM102', name: 'Intro to AI', credits: 3, type: 'theory' },
      { code: 'EN101', name: 'Technical English', credits: 2, type: 'theory' },
    ],
    2: [
      { code: 'MA201', name: 'Engineering Mathematics II', credits: 4, type: 'theory' },
      { code: 'AM201', name: 'Data Structures', credits: 3, type: 'theory' },
      { code: 'AM202', name: 'Probability & Statistics', credits: 3, type: 'theory' },
      { code: 'AM201L', name: 'DSA Lab', credits: 2, type: 'lab' },
      { code: 'AM203', name: 'Linear Algebra for ML', credits: 3, type: 'theory' },
      { code: 'CH201', name: 'Engineering Chemistry', credits: 3, type: 'theory' },
    ],
    3: [
      { code: 'AM301', name: 'Machine Learning Foundations', credits: 3, type: 'theory' },
      { code: 'AM302', name: 'Neural Networks', credits: 3, type: 'theory' },
      { code: 'AM303', name: 'Database Management', credits: 3, type: 'theory' },
      { code: 'AM301L', name: 'ML Lab', credits: 2, type: 'lab' },
      { code: 'AM304', name: 'Algorithms & Complexity', credits: 3, type: 'theory' },
      { code: 'AM305', name: 'Operating Systems', credits: 3, type: 'theory' },
    ],
    4: [
      { code: 'AM401', name: 'Deep Learning', credits: 3, type: 'theory' },
      { code: 'AM402', name: 'Computer Vision', credits: 3, type: 'theory' },
      { code: 'AM403', name: 'Natural Language Processing', credits: 3, type: 'theory' },
      { code: 'AM401L', name: 'DL Lab', credits: 2, type: 'lab' },
      { code: 'AM404', name: 'Bayesian Methods', credits: 3, type: 'theory' },
      { code: 'MA401', name: 'Optimization for ML', credits: 4, type: 'theory' },
    ],
    5: [
      { code: 'AM501', name: 'Reinforcement Learning', credits: 3, type: 'theory' },
      { code: 'AM502', name: 'Generative Models', credits: 3, type: 'theory' },
      { code: 'AM503', name: 'Speech & Audio Processing', credits: 3, type: 'theory' },
      { code: 'AM502L', name: 'Gen Models Lab', credits: 2, type: 'lab' },
      { code: 'AME01', name: 'Professional Elective I', credits: 3, type: 'elective' },
    ],
    6: [
      { code: 'AM601', name: 'Autonomous Systems', credits: 3, type: 'theory' },
      { code: 'AM602', name: 'Explainable AI', credits: 3, type: 'theory' },
      { code: 'AM603', name: 'Federated Learning', credits: 3, type: 'theory' },
      { code: 'AM601L', name: 'Autonomous Systems Lab', credits: 2, type: 'lab' },
      { code: 'AME02', name: 'Professional Elective II', credits: 3, type: 'elective' },
    ],
    7: [
      { code: 'AM701', name: 'AI in Healthcare', credits: 3, type: 'theory' },
      { code: 'AME03', name: 'Open Elective I', credits: 3, type: 'elective' },
      { code: 'AM701L', name: 'Project Phase I', credits: 4, type: 'lab' },
    ],
    8: [
      { code: 'AME04', name: 'Open Elective II', credits: 3, type: 'elective' },
      { code: 'AM801L', name: 'Project Phase II', credits: 8, type: 'lab' },
      { code: 'AM802', name: 'Professional Ethics', credits: 2, type: 'theory' },
    ],
  },
  ct: {
    1: [
      { code: 'MA101', name: 'Engineering Mathematics I', credits: 4, type: 'theory' },
      { code: 'PH101', name: 'Engineering Physics', credits: 3, type: 'theory' },
      { code: 'CT101', name: 'Computer Fundamentals', credits: 3, type: 'theory' },
      { code: 'CT101L', name: 'Computer Lab', credits: 2, type: 'lab' },
      { code: 'CT102', name: 'Programming in C', credits: 3, type: 'theory' },
      { code: 'EN101', name: 'Technical English', credits: 2, type: 'theory' },
    ],
    2: [
      { code: 'MA201', name: 'Engineering Mathematics II', credits: 4, type: 'theory' },
      { code: 'CT201', name: 'Data Structures', credits: 3, type: 'theory' },
      { code: 'CT202', name: 'Digital Logic', credits: 3, type: 'theory' },
      { code: 'CT201L', name: 'DSA Lab', credits: 2, type: 'lab' },
      { code: 'CT203', name: 'Discrete Mathematics', credits: 3, type: 'theory' },
      { code: 'CH201', name: 'Engineering Chemistry', credits: 3, type: 'theory' },
    ],
    3: [
      { code: 'CT301', name: 'OOP with Java', credits: 3, type: 'theory' },
      { code: 'CT302', name: 'Computer Architecture', credits: 3, type: 'theory' },
      { code: 'CT303', name: 'DBMS', credits: 3, type: 'theory' },
      { code: 'CT303L', name: 'DBMS Lab', credits: 2, type: 'lab' },
      { code: 'CT301L', name: 'Java Lab', credits: 2, type: 'lab' },
      { code: 'CT304', name: 'Operating Systems', credits: 3, type: 'theory' },
    ],
    4: [
      { code: 'CT401', name: 'Computer Networks', credits: 3, type: 'theory' },
      { code: 'CT402', name: 'Software Engineering', credits: 3, type: 'theory' },
      { code: 'CT403', name: 'Web Technologies', credits: 3, type: 'theory' },
      { code: 'CT403L', name: 'Web Tech Lab', credits: 2, type: 'lab' },
      { code: 'CT404', name: 'Algorithms', credits: 3, type: 'theory' },
      { code: 'MA401', name: 'Probability & Statistics', credits: 4, type: 'theory' },
    ],
    5: [
      { code: 'CT501', name: 'Mobile Computing', credits: 3, type: 'theory' },
      { code: 'CT502', name: 'Information Security', credits: 3, type: 'theory' },
      { code: 'CT503', name: 'Data Mining', credits: 3, type: 'theory' },
      { code: 'CT501L', name: 'Mobile App Lab', credits: 2, type: 'lab' },
      { code: 'CTE01', name: 'Professional Elective I', credits: 3, type: 'elective' },
    ],
    6: [
      { code: 'CT601', name: 'Cloud Computing', credits: 3, type: 'theory' },
      { code: 'CT602', name: 'Machine Learning Basics', credits: 3, type: 'theory' },
      { code: 'CT603', name: 'Distributed Systems', credits: 3, type: 'theory' },
      { code: 'CT601L', name: 'Cloud Lab', credits: 2, type: 'lab' },
      { code: 'CTE02', name: 'Professional Elective II', credits: 3, type: 'elective' },
    ],
    7: [
      { code: 'CT701', name: 'Cyber Forensics', credits: 3, type: 'theory' },
      { code: 'CTE03', name: 'Open Elective I', credits: 3, type: 'elective' },
      { code: 'CT701L', name: 'Project Phase I', credits: 4, type: 'lab' },
    ],
    8: [
      { code: 'CTE04', name: 'Open Elective II', credits: 3, type: 'elective' },
      { code: 'CT801L', name: 'Project Phase II', credits: 8, type: 'lab' },
      { code: 'CT802', name: 'Professional Ethics', credits: 2, type: 'theory' },
    ],
  },
};

export function getSubjectsForSemester(deptId: string, semester: number): Subject[] {
  return departmentSubjects[deptId]?.[semester] || [];
}

export function getAllSubjectsForDept(deptId: string): Subject[] {
  const all: Subject[] = [];
  for (let sem = 1; sem <= 8; sem++) {
    all.push(...getSubjectsForSemester(deptId, sem));
  }
  return all;
}

const firstNames = ['Rahul', 'Priya', 'Amit', 'Sneha', 'Vikram', 'Anjali', 'Arjun', 'Divya', 'Karthik', 'Meera', 'Rohan', 'Swathi'];
const lastNames = ['Kumar', 'Sharma', 'Singh', 'Patel', 'Reddy', 'Nair', 'Das', 'Gupta', 'Iyer', 'Joshi', 'Verma', 'Rao'];

export interface SubjectGrade {
  code: string;
  name: string;
  grade: number;
  credits: number;
}

export interface Student {
  id: string;
  name: string;
  rollNo: string;
  email: string;
  contact: string;
  department: string;
  year: number;
  attendance: number;
  cgpa: number;
  sgpa: number[];
  projects: number;
  competitions: number;
  academicGrowth: { sem: string; gpa: number }[];
  projectGrowth: { month: string; projects: number; competitions: number }[];
  semesterGrades: Record<number, SubjectGrade[]>;
}

function generateStudents(dept: string, year: number): Student[] {
  const count = 8 + Math.floor(Math.random() * 5);
  return Array.from({ length: count }, (_, i) => {
    const firstName = firstNames[i % firstNames.length];
    const lastName = lastNames[(i + 3) % lastNames.length];
    const rollNo = `${dept.toUpperCase()}${year}${String(i + 1).padStart(2, '0')}`;
    const sgpa = Array.from({ length: year * 2 }, () => +(2.5 + Math.random() * 7.5).toFixed(2));
    const cgpa = +(sgpa.reduce((a, b) => a + b, 0) / sgpa.length).toFixed(2);

    // Generate subject-wise grades per semester
    const semesterGrades: Record<number, SubjectGrade[]> = {};
    for (let sem = 1; sem <= year * 2; sem++) {
      const subjects = getSubjectsForSemester(dept, sem);
      semesterGrades[sem] = subjects.map(sub => ({
        code: sub.code,
        name: sub.name,
        grade: +(2 + Math.random() * 8).toFixed(1),
        credits: sub.credits,
      }));
    }

    return {
      id: `${dept}-${year}-${i}`,
      name: `${firstName} ${lastName}`,
      rollNo,
      email: `${firstName.toLowerCase()}.${rollNo.toLowerCase()}@university.edu`,
      contact: `+91 ${9000000000 + Math.floor(Math.random() * 999999999)}`,
      department: dept.toUpperCase(),
      year,
      attendance: +(60 + Math.random() * 38).toFixed(1),
      cgpa,
      sgpa,
      projects: Math.floor(Math.random() * 8),
      competitions: Math.floor(Math.random() * 5),
      academicGrowth: sgpa.map((gpa, idx) => ({ sem: `Sem ${idx + 1}`, gpa })),
      projectGrowth: ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov'].slice(0, Math.min(6, year * 2)).map((month, idx) => ({
        month,
        projects: Math.floor(Math.random() * (idx + 1) * 1.5),
        competitions: Math.floor(Math.random() * (idx + 1)),
      })),
      semesterGrades,
    };
  });
}

const studentCache: Record<string, Student[]> = {};

export function getStudents(dept: string, year: number): Student[] {
  const key = `${dept}-${year}`;
  if (!studentCache[key]) {
    studentCache[key] = generateStudents(dept, year);
  }
  return studentCache[key];
}

export function getAllStudents(): Student[] {
  const all: Student[] = [];
  for (const dept of departments) {
    for (const year of years) {
      all.push(...getStudents(dept.id, year.id));
    }
  }
  return all;
}

export function getStudentById(id: string): Student | undefined {
  for (const students of Object.values(studentCache)) {
    const found = students.find(s => s.id === id);
    if (found) return found;
  }
  for (const dept of departments) {
    for (const year of years) {
      const students = getStudents(dept.id, year.id);
      const found = students.find(s => s.id === id);
      if (found) return found;
    }
  }
  return undefined;
}

export type RemarkType = 'success' | 'warning' | 'destructive' | 'info';

export interface PerformanceRemark {
  text: string;
  type: RemarkType;
  isHighRisk: boolean;
  details: string[];
}

export function getPerformanceRemark(student: Student): PerformanceRemark {
  const { cgpa, attendance, projects, competitions } = student;
  const details: string[] = [];

  if (attendance < 75) details.push('⚠️ Attendance below 75% — at risk of detention');
  if (cgpa < 5) details.push('🚨 CGPA critically low — academic probation risk');
  if (cgpa < 6 && cgpa >= 5) details.push('📉 Below average CGPA — needs academic support');
  if (projects < 2) details.push('📂 Very few projects — needs more practical exposure');
  if (competitions === 0) details.push('🏆 No competition participation');
  if (cgpa >= 8 && projects >= 4) details.push('🌟 Top performer in academics and projects');
  if (attendance >= 90) details.push('✅ Excellent attendance record');

  const isHighRisk = cgpa < 5 || attendance < 65 || (cgpa < 6 && attendance < 75);

  if (isHighRisk) {
    return { text: '🚨 HIGH RISK — Immediate intervention required. Low academics and/or attendance.', type: 'destructive', isHighRisk: true, details };
  }
  if (cgpa >= 8 && projects >= 4 && competitions >= 2 && attendance >= 85) {
    return { text: '🌟 Outstanding! Excellent in academics, projects, and competitions.', type: 'success', isHighRisk: false, details };
  }
  if (cgpa >= 7 && projects >= 3 && attendance >= 75) {
    return { text: '👍 Good performance overall. Keep up the good work!', type: 'success', isHighRisk: false, details };
  }
  if (cgpa >= 7 && projects < 2) {
    return { text: '📚 Good at academics but needs more involvement in projects and competitions.', type: 'warning', isHighRisk: false, details };
  }
  if (cgpa < 6 && projects >= 3) {
    return { text: '🔧 Strong in projects but academics need significant improvement.', type: 'warning', isHighRisk: false, details };
  }
  if (attendance < 75) {
    return { text: '⚠️ Low attendance detected. Needs immediate improvement in regularity.', type: 'destructive', isHighRisk: false, details };
  }
  return { text: '📈 Average performance. Has potential to improve in all areas.', type: 'info', isHighRisk: false, details };
}

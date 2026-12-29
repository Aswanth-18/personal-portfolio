export const skillsContent = {
  heading: 'Tools of the trade.',
  filters: [
    { id: 'all', label: 'All' },
    { id: 'languages', label: 'Languages' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'database', label: 'Database' },
    { id: 'tools', label: 'Tools' },
    { id: 'ai-ml', label: 'AI & ML' },
    { id: 'core', label: 'Core Concepts' },
  ],
  items: [
    // Programming languages
    {
      name: 'Java',
      category: 'languages',
      categoryLabel: 'Languages',
      icon: 'devicon-java-plain',
      explanation:
        'Used for object-oriented programming, application development, data structures and algorithms.',
    },
    {
      name: 'JavaScript',
      category: 'languages',
      categoryLabel: 'Languages',
      icon: 'devicon-javascript-plain',
      explanation:
        'Used to create interactive websites, dynamic interfaces and application logic.',
    },
    {
      name: 'Python',
      note: 'Basic',
      category: 'languages',
      categoryLabel: 'Languages',
      icon: 'devicon-python-plain',
      explanation:
        'Used for automation, data processing and introductory machine learning.',
    },

    // Frontend
    {
      name: 'HTML',
      category: 'frontend',
      categoryLabel: 'Frontend',
      icon: 'devicon-html5-plain',
      explanation:
        'Used to define the structure and content of web pages.',
    },
    {
      name: 'CSS',
      category: 'frontend',
      categoryLabel: 'Frontend',
      icon: 'devicon-css3-plain',
      explanation:
        'Used to control layouts, styling, responsiveness and visual presentation.',
    },
    {
      name: 'React.js',
      category: 'frontend',
      categoryLabel: 'Frontend',
      icon: 'devicon-react-original',
      explanation:
        'Used to build reusable UI components and interactive web applications.',
    },
    {
      name: 'Tailwind CSS',
      category: 'frontend',
      categoryLabel: 'Frontend',
      icon: 'devicon-tailwindcss-original',
      explanation:
        'Used to create responsive and consistent interfaces through utility-based styling.',
    },

    // Backend
    {
      name: 'Node.js',
      category: 'backend',
      categoryLabel: 'Backend',
      icon: 'devicon-nodejs-plain',
      explanation:
        'Used to execute JavaScript outside the browser and develop backend applications.',
    },
    {
      name: 'Express.js',
      category: 'backend',
      categoryLabel: 'Backend',
      icon: 'devicon-express-original',
      explanation:
        'Used to build web servers, backend routes and RESTful APIs.',
    },
    {
      name: 'RESTful APIs',
      category: 'backend',
      categoryLabel: 'Backend',
      icon: null,
      fallbackIcon: 'workflow',
      explanation:
        'Used to enable communication and data exchange between frontend and backend applications.',
    },

    // Database
    {
      name: 'MongoDB',
      category: 'database',
      categoryLabel: 'Database',
      icon: 'devicon-mongodb-plain',
      explanation:
        'Used to store and retrieve data in flexible document-based databases.',
    },
    {
      name: 'Mongoose',
      category: 'database',
      categoryLabel: 'Database',
      icon: 'devicon-mongoose-original',
      explanation:
        'Used to define schemas, validate data and interact with MongoDB from Node.js.',
    },

    // Tools
    {
      name: 'Git',
      category: 'tools',
      categoryLabel: 'Tools',
      icon: 'devicon-git-plain',
      explanation:
        'Used to track code changes, manage versions and support collaborative development.',
    },
    {
      name: 'GitHub',
      category: 'tools',
      categoryLabel: 'Tools',
      icon: 'devicon-github-original',
      explanation:
        'Used to host repositories, collaborate on projects and manage source code.',
    },
    {
      name: 'VS Code',
      category: 'tools',
      categoryLabel: 'Tools',
      icon: 'devicon-vscode-plain',
      explanation:
        'Used to write, debug and manage software projects.',
    },

    // AI & Machine Learning
    {
      name: 'Pandas',
      category: 'ai-ml',
      categoryLabel: 'AI & ML',
      icon: 'devicon-pandas-plain',
      explanation:
        'Used for data manipulation, cleaning and analysis in Python.',
    },
    {
      name: 'NumPy',
      category: 'ai-ml',
      categoryLabel: 'AI & ML',
      icon: 'devicon-numpy-plain',
      explanation:
        'Used for numerical calculations and efficient array-based operations.',
    },
    {
      name: 'Scikit-learn',
      category: 'ai-ml',
      categoryLabel: 'AI & ML',
      icon: 'devicon-scikitlearn-plain',
      explanation:
        'Used to build and evaluate traditional machine learning models.',
    },

    // Core Concepts
    {
      name: 'Data Structures and Algorithms',
      category: 'core',
      categoryLabel: 'Core Concepts',
      icon: null,
      fallbackIcon: 'git-branch',
      explanation:
        'Used to organize information and develop efficient computational solutions.',
    },
    {
      name: 'Problem Solving',
      category: 'core',
      categoryLabel: 'Core Concepts',
      icon: null,
      fallbackIcon: 'lightbulb',
      explanation:
        'Used to analyze challenges, design logical solutions and improve implementation efficiency.',
    },
  ],
  competitiveProgramming: [
    {
      platform: 'LeetCode',
      highlight: '200+ problems solved',
      description: 'Consistent algorithmic problem solving and interview preparation.',
      url: 'https://leetcode.com/u/Aswanth_18',
    },
    {
      platform: 'Codeforces',
      highlight: 'Pupil',
      description: 'Competitive programming contests focusing on speed and logic.',
      url: null, // Intentionally null — do not invent a Codeforces URL.
    },
  ],
};

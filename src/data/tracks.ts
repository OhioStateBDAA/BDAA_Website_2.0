// Taken from the Fall 2026 workshop decks in the Project Hub. Update each semester.
export interface Photo { src: string; alt: string }
export interface TrackStep { when: string; title: string; text: string; handIn?: string }
export interface Track { id: string; name: string; short: string; level: string; team?: string; finish: string; tools: string; example?: string; photo: Photo; steps: TrackStep[] }

// Shown beside the first steps of every track.
export const workshopPhotos: Photo[] = [
  { src: '/img/2026/workshop.jpg', alt: 'A BDAA member presenting to a full lecture hall' },
  { src: '/img/2026/workshop-members.jpg', alt: 'Members following along on laptops in a lecture hall' },
];

// Paste the application link here when signups open (for example a tally.so form).
export const applicationUrl: string | null = null;

export const tracks: Track[] = [
  {
    id: 'data-science', name: 'Data Science & Analytics',
    short: 'Analyze a dataset, from cleaning it to presenting your findings.',
    level: 'Beginner', tools: 'Python, SQL and Tableau',
    finish: 'A finished analysis with dashboards',
    example: 'What Makes a Movie “Successful?”',
    photo: { src: '/img/2026/data-science-poster.jpg', alt: 'A member explaining the charts on her poster about successful movies' },
    steps: [
      { when: 'Start', title: 'Find a question', text: 'Pick a dataset and decide what you want to learn from it. Good questions come before good charts.' },
      { when: 'Prepare', title: 'Clean the data', text: 'Import the files, fix missing or incorrect values, and organize the data for analysis.' },
      { when: 'Explore', title: 'Look for patterns', text: 'Chart the data to find trends, outliers and unexpected results.', handIn: 'Three charts or dashboards you could present' },
      { when: 'Model', title: 'Test your idea', text: 'Build features that matter, fit a model, and check whether the result holds up.' },
      { when: 'Present', title: 'Present your findings', text: 'Explain the results clearly to people without a statistics background, then present at the Research Gala.', handIn: 'Poster and presentation' },
    ],
  },
  {
    id: 'machine-learning', name: 'Machine Learning',
    short: 'Train a model on a problem you choose, with help from TAs.',
    level: 'Beginner', team: 'Grouped by technique', tools: 'Python',
    finish: 'A trained model and a poster',
    example: 'Brain MRI Cancer Predictor',
    photo: { src: '/img/2026/machine-learning-winner.jpg', alt: 'A member holding a certificate beside his malware image classification poster' },
    steps: [
      { when: 'Learn', title: 'Get the basics', text: 'Learn what classification, regression and clustering are, and when each one fits.' },
      { when: 'Choose', title: 'Pitch three ideas', text: 'Bring three project ideas and the technique each one needs. Narrow them down with a TA.', handIn: 'Three ideas with datasets' },
      { when: 'Build', title: 'Train a model', text: 'Get your data in and start building, with TAs available to help.' },
      { when: 'Regroup', title: 'Solve it together', text: 'Work with people using the same technique, then with people stuck on the same problem.' },
      { when: 'Present', title: 'Test and present', text: 'Test on data the model has never seen, practice your talk, and present at the Research Gala.', handIn: 'Poster and presentation' },
    ],
  },
  {
    id: 'product-development', name: 'Product Development',
    short: 'Research a client’s problem and design a solution. All majors welcome.',
    level: 'Intermediate', team: 'Teams of 3', tools: 'Interviews, PRDs and prototypes',
    finish: 'A prototype pitched to the client',
    photo: { src: '/img/2026/gala-floor.jpg', alt: 'Visitors talking with members in front of project posters' },
    steps: [
      { when: 'Week 2', title: 'Meet your client', text: 'Get matched with a team and a real problem. In fall, the client was University Libraries.' },
      { when: 'Week 3', title: 'Interview users', text: 'Talk to the people affected by the problem and learn how things work today.' },
      { when: 'Weeks 4 to 5', title: 'Define the problem', text: 'Organize your research, look for common themes and choose what to solve.' },
      { when: 'Weeks 6 to 8', title: 'Build a prototype', text: 'Write the product requirements, build a prototype, show it to stakeholders and improve it.', handIn: 'Prototype demo and iteration plan' },
      { when: 'Weeks 9 to 10', title: 'Present to the client', text: 'Practice, then demo your recommendation to university leadership.', handIn: 'Final deck and demo' },
    ],
  },
  {
    id: 'foundations-ai', name: 'Foundations of AI',
    short: 'Build an AI agent that automates a repetitive task.',
    level: 'Intermediate', team: 'Solo or up to 4', tools: 'Python, Cursor, GitHub and AI Studio',
    finish: 'A working agent inside an app',
    example: 'ProdPilot',
    photo: { src: '/img/2026/ai-winners.jpg', alt: 'Two members holding first place certificates' },
    steps: [
      { when: 'Week 2', title: 'Choose a task', text: 'Look for a repetitive task that can be described as clear steps.', handIn: 'Two ideas worth automating' },
      { when: 'Weeks 3 to 4', title: 'Design the agent', text: 'Learn how agents use tools and make decisions, then write down exactly what yours will do.', handIn: 'Product requirements document' },
      { when: 'Week 5', title: 'Build a first version', text: 'Build the smallest version that works, with only the features it needs.', handIn: 'Video of it working' },
      { when: 'Weeks 6 to 8', title: 'Test and improve', text: 'Fix problems, get your work reviewed and refine it.', handIn: 'Demo, then the polished build' },
      { when: 'Weeks 9 to 10', title: 'Present your agent', text: 'Make a poster, prepare a three-minute demo and present at the Research Gala.', handIn: 'Poster and live demo' },
    ],
  },
];

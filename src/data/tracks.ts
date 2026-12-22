// Taken from the Fall 2026 workshop decks in the Project Hub. Update each semester.
export interface TrackStep { when: string; title: string; text: string; handIn?: string; scene: 0 | 1 | 2 | 3 | 4 }
export interface Track { id: string; name: string; short: string; level: string; team?: string; finish: string; tools: string; steps: TrackStep[] }

// Paste the application link here when signups open (for example a tally.so form).
export const applicationUrl: string | null = null;

export const tracks: Track[] = [
  {
    id: 'data-science', name: 'Data Science & Analytics',
    short: 'Analyze a dataset, from cleaning it to presenting your findings.',
    level: 'Beginner', tools: 'Python, SQL and Tableau',
    finish: 'A finished analysis with dashboards',
    steps: [
      { when: 'Start', title: 'Find a question', text: 'Pick a dataset and decide what you want to learn from it. Good questions come before good charts.', scene: 0 },
      { when: 'Prepare', title: 'Clean the data', text: 'Import the files, fix missing or incorrect values, and organize the data for analysis.', scene: 1 },
      { when: 'Explore', title: 'Look for patterns', text: 'Chart the data to find trends, outliers and unexpected results.', handIn: 'Three charts or dashboards you could present', scene: 2 },
      { when: 'Model', title: 'Test your idea', text: 'Build features that matter, fit a model, and check whether the result holds up.', scene: 4 },
      { when: 'Present', title: 'Present your findings', text: 'Explain the results clearly to people without a statistics background, then present at the Research Gala.', handIn: 'Poster and presentation', scene: 3 },
    ],
  },
  {
    id: 'machine-learning', name: 'Machine Learning',
    short: 'Train a model on a problem you choose, with help from TAs.',
    level: 'Beginner', team: 'Grouped by technique', tools: 'Python',
    finish: 'A trained model and a poster',
    steps: [
      { when: 'Learn', title: 'Get the basics', text: 'Learn what classification, regression and clustering are, and when each one fits.', scene: 0 },
      { when: 'Choose', title: 'Pitch three ideas', text: 'Bring three project ideas and the technique each one needs. Narrow them down with a TA.', handIn: 'Three ideas with datasets', scene: 1 },
      { when: 'Build', title: 'Train a model', text: 'Get your data in and start building, with TAs available to help.', scene: 2 },
      { when: 'Regroup', title: 'Solve it together', text: 'Work with people using the same technique, then with people stuck on the same problem.', scene: 4 },
      { when: 'Present', title: 'Test and present', text: 'Test on data the model has never seen, practice your talk, and present at the Research Gala.', handIn: 'Poster and presentation', scene: 3 },
    ],
  },
  {
    id: 'product-development', name: 'Product Development',
    short: 'Research a client’s problem and design a solution. All majors welcome.',
    level: 'Intermediate', team: 'Teams of 3', tools: 'Interviews, PRDs and prototypes',
    finish: 'A prototype pitched to the client',
    steps: [
      { when: 'Week 2', title: 'Meet your client', text: 'Get matched with a team and a real problem. In fall, the client was University Libraries.', scene: 4 },
      { when: 'Week 3', title: 'Interview users', text: 'Talk to the people affected by the problem and learn how things work today.', scene: 0 },
      { when: 'Weeks 4 to 5', title: 'Define the problem', text: 'Organize your research, look for common themes and choose what to solve.', scene: 1 },
      { when: 'Weeks 6 to 8', title: 'Build a prototype', text: 'Write the product requirements, build a prototype, show it to stakeholders and improve it.', handIn: 'Prototype demo and iteration plan', scene: 2 },
      { when: 'Weeks 9 to 10', title: 'Present to the client', text: 'Practice, then demo your recommendation to university leadership.', handIn: 'Final deck and demo', scene: 3 },
    ],
  },
  {
    id: 'foundations-ai', name: 'Foundations of AI',
    short: 'Build an AI agent that automates a repetitive task.',
    level: 'Intermediate', team: 'Solo or up to 4', tools: 'Python, Cursor, GitHub and AI Studio',
    finish: 'A working agent inside an app',
    steps: [
      { when: 'Week 2', title: 'Choose a task', text: 'Look for a repetitive task that can be described as clear steps.', handIn: 'Two ideas worth automating', scene: 0 },
      { when: 'Weeks 3 to 4', title: 'Design the agent', text: 'Learn how agents use tools and make decisions, then write down exactly what yours will do.', handIn: 'Product requirements document', scene: 1 },
      { when: 'Week 5', title: 'Build a first version', text: 'Build the smallest version that works, with only the features it needs.', handIn: 'Video of it working', scene: 2 },
      { when: 'Weeks 6 to 8', title: 'Test and improve', text: 'Fix problems, get your work reviewed and refine it.', handIn: 'Demo, then the polished build', scene: 4 },
      { when: 'Weeks 9 to 10', title: 'Present your agent', text: 'Make a poster, prepare a three-minute demo and present at the Research Gala.', handIn: 'Poster and live demo', scene: 3 },
    ],
  },
];

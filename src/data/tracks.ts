// Taken from the Fall 2026 workshop decks in the Project Hub. Update each semester.
export interface TrackStep { when: string; title: string; text: string; handIn?: string; scene: 0 | 1 | 2 | 3 | 4 }
export interface Track { id: string; name: string; short: string; level: string; team?: string; finish: string; tools: string; steps: TrackStep[] }

// Paste the application link here when signups open (for example a tally.so form).
export const applicationUrl: string | null = null;

export const tracks: Track[] = [
  {
    id: 'data-science', name: 'Data Science & Analytics',
    short: 'Take a messy dataset all the way to a story people understand.',
    level: 'Beginner', tools: 'Python, SQL and Tableau',
    finish: 'A finished analysis with dashboards',
    steps: [
      { when: 'Start', title: 'Find a question', text: 'Pick a dataset and decide what you want to learn from it. Good questions come before good charts.', scene: 0 },
      { when: 'Prepare', title: 'Clean the mess', text: 'Import the files, deal with what is missing or wrong, and get the data into shape.', scene: 1 },
      { when: 'Explore', title: 'Look for patterns', text: 'Plot everything. Find the trends, the outliers and the parts that surprise you.', handIn: 'Three charts or dashboards you could present', scene: 2 },
      { when: 'Model', title: 'Test your idea', text: 'Build features that matter, fit a model, and check whether the result holds up.', scene: 4 },
      { when: 'Present', title: 'Tell the story', text: 'Turn the results into something a person with no stats background can follow, then show it at the Research Gala.', handIn: 'Poster and presentation', scene: 3 },
    ],
  },
  {
    id: 'machine-learning', name: 'Machine Learning',
    short: 'Train a model on a problem you picked, with TAs beside you.',
    level: 'Beginner', team: 'Grouped by technique', tools: 'Python',
    finish: 'A trained model and a poster',
    steps: [
      { when: 'Learn', title: 'Get the basics', text: 'Learn what classification, regression and clustering are, and when each one fits.', scene: 0 },
      { when: 'Choose', title: 'Pitch three ideas', text: 'Bring three project ideas and the technique each one needs. Narrow them down with a TA.', handIn: 'Three ideas with datasets', scene: 1 },
      { when: 'Build', title: 'Train a model', text: 'Get your data in and start building, with TAs in the room to help when it breaks.', scene: 2 },
      { when: 'Regroup', title: 'Solve it together', text: 'Work with people using the same technique, then with people stuck on the same problem.', scene: 4 },
      { when: 'Present', title: 'Prove it works', text: 'Test on data the model has never seen, practice your talk, and present at the Research Gala.', handIn: 'Poster and presentation', scene: 3 },
    ],
  },
  {
    id: 'product-development', name: 'Product Development',
    short: 'Solve a real problem for a real client. All majors welcome.',
    level: 'Intermediate', team: 'Teams of 3', tools: 'Interviews, PRDs and prototypes',
    finish: 'A prototype pitched to the client',
    steps: [
      { when: 'Week 2', title: 'Meet your client', text: 'Get matched with a team and a real problem. In fall, the client was University Libraries.', scene: 4 },
      { when: 'Week 3', title: 'Go talk to people', text: 'Interview the people who live with the problem. Ask how it works today, and don’t pitch yet.', scene: 0 },
      { when: 'Weeks 4 to 5', title: 'Find the real problem', text: 'Sort what you heard, look for what keeps coming up, and choose the part worth fixing.', scene: 1 },
      { when: 'Weeks 6 to 8', title: 'Prototype it', text: 'Write the product requirements, build a prototype, show it to stakeholders and improve it.', handIn: 'Prototype demo and iteration plan', scene: 2 },
      { when: 'Weeks 9 to 10', title: 'Make the pitch', text: 'Practice, then demo your recommendation to university leadership.', handIn: 'Final deck and demo', scene: 3 },
    ],
  },
  {
    id: 'foundations-ai', name: 'Foundations of AI',
    short: 'Build an AI agent that takes a boring task off someone’s plate.',
    level: 'Intermediate', team: 'Solo or up to 4', tools: 'Python, Cursor, GitHub and AI Studio',
    finish: 'A working agent inside an app',
    steps: [
      { when: 'Week 2', title: 'Find a boring task', text: 'If you can describe it as steps someone repeats, an agent can probably do it.', handIn: 'Two ideas worth automating', scene: 0 },
      { when: 'Weeks 3 to 4', title: 'Design the agent', text: 'Learn how agents use tools and make decisions, then write down exactly what yours will do.', handIn: 'Product requirements document', scene: 1 },
      { when: 'Week 5', title: 'Ship a first version', text: 'Build the smallest version that works, with only the features it needs.', handIn: 'Video of it working', scene: 2 },
      { when: 'Weeks 6 to 8', title: 'Make it good', text: 'Fix what broke, get it reviewed, and polish it until you would hand it to a stranger.', handIn: 'Demo, then the polished build', scene: 4 },
      { when: 'Weeks 9 to 10', title: 'Show it off', text: 'Make a poster, tighten your demo to three minutes, and present at the Research Gala.', handIn: 'Poster and live demo', scene: 3 },
    ],
  },
];

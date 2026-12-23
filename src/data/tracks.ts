// Summaries come from the Fall 2026 Project Series application (tally.so/r/KY24Mk)
// and the Project Hub on Notion. Update them each semester.
export interface Photo { src: string; alt: string }
export interface Track {
  id: string;
  name: string;
  short: string;
  summary: string;
  facts: [label: string, value: string][];
  photo: Photo;
}

// Paste the application link here when signups open (for example a tally.so form).
export const applicationUrl: string | null = null;


export const tracks: Track[] = [
  {
    id: 'data-science', name: 'Data Science & Analytics',
    short: 'Learn to work with data, from cleaning to telling its story.',
    summary: 'Workshops cover exploratory analysis, data cleaning, visualization, feature creation and finding patterns, then presenting what you found through data storytelling.',
    facts: [
      ['Best for', 'A less technical introduction to data projects'],
      ['Tools', 'Python, SQL, and Tableau or Power BI'],
      ['Past project', 'What Makes a Movie “Successful?”'],
    ],
    photo: { src: '/img/2026/data-science-poster.jpg', alt: 'A member explaining the charts on her poster about successful movies' },
  },
  {
    id: 'machine-learning', name: 'Machine Learning',
    short: 'Build and apply your own machine learning model.',
    summary: 'Learn how to choose the right model, set up your development environment and turn an idea into a project you can finish. Early workshops introduce the main types of models, with guidance from TAs and past participants.',
    facts: [
      ['Best for', 'Members who want a more technical challenge'],
      ['Tools', 'Python and machine learning libraries'],
      ['Past project', 'Brain MRI Cancer Predictor'],
    ],
    photo: { src: '/img/2026/machine-learning-winner.jpg', alt: 'A member holding a certificate beside his malware image classification poster' },
  },
  {
    id: 'product-development', name: 'Product Development',
    short: 'Solve a real business problem like a consulting team.',
    summary: 'Teams research users and the market, define the problem, develop a strategy, adapt to changing constraints and present recommendations to executives. It runs like a consulting or product internship.',
    facts: [
      ['Best for', 'Consulting, product management, strategy and research. No technical background needed.'],
      ['Format', '8 weeks, application-based, limited spots and stricter attendance'],
      ['You finish with', 'An executive consulting deck and a final presentation'],
    ],
    photo: { src: '/img/2026/gala-floor.jpg', alt: 'Visitors talking with members in front of project posters' },
  },
  {
    id: 'foundations-ai', name: 'Foundations of AI',
    short: 'Learn how AI apps are built, then build your own.',
    summary: 'Start with how models and transformers work, then take your own AI-powered product from idea to working prototype. The second half focuses on connecting the pieces, testing and improving it.',
    facts: [
      ['Best for', 'Members interested in AI who are comfortable learning some programming'],
      ['Tools', 'Git and GitHub, APIs, pretrained models and AI development tools'],
      ['Past project', 'ProdPilot'],
    ],
    photo: { src: '/img/2026/ai-winners.jpg', alt: 'Two members holding first place certificates' },
  },
];

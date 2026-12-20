type NodeLabel = [name: string, detail: string];

export interface Project {
  id: string;
  slug: string;
  index: string;
  title: string;
  client: string;
  year: string;
  description: string;
  color: string;
  image: string;
  film: string;
  preview: string;
  github: string;
  link?: string;
  story: string;
  question: string;
  detail: string;
  stack: string[];
  input: NodeLabel;
  core: NodeLabel;
  branches: NodeLabel[];
  captions: [string, string];
}

const github = 'https://github.com/harshhhuu/';
const filmBase = 'https://pub-f556ae3774ce400b8d1efc28def0f97b.r2.dev/films/';
export const INTRO_FILM = filmBase + 'On-Paper.mp4';

const studies: Omit<Project, 'index' | 'slug' | 'film' | 'preview' | 'image'>[] = [
  {
    id: 'ghostdesk', title: 'GhostDesk', client: 'Capstone project', year: '2026', color: '#ABC6FF',
    github: github + 'GhostDesk---Desktop-Automation-Agent',
    description: 'A Windows assistant that answers questions about your files and carries out tasks on your desktop.',
    question: 'Which invoice is wrong?',
    story: 'Three invoices, three totals, one discrepancy. Drop the files into the chat and ask GhostDesk to compare them. The answer stays alongside the original question, so you can follow up without attaching everything again.',
    stack: ['Electron', 'React', 'TypeScript', 'Python', 'SQLite', 'Gemini', 'Ollama'],
    input: ['Windows app', 'React chat inside Electron'],
    core: ['Python service', 'Routes questions and tasks'],
    branches: [
      ['Model provider', 'Gemini or local Ollama'],
      ['Desktop tools', 'Browser, files and Office'],
      ['Local storage', 'Conversations in SQLite'],
    ],
    detail: 'A question only needs the conversation and relevant file contents. It skips desktop automation entirely. A task can use browser and Office tools, with a review step for consequential actions. Chat history lives on the device, but the model setting determines where the prompt and attachments are processed.',
    captions: ['The chat workspace for questions about files.', 'The tools available to a desktop workflow.'],
  },
  {
    id: 'incisorai', title: 'IncisorAI', client: 'Coral Hackathon', year: '2026', color: '#85F4C7',
    github: github + 'Incisor-AI',
    description: 'An investigation workspace that connects production alerts to error traces, deployments and code changes.',
    question: 'What changed before checkout failed?',
    story: 'In the film, the checkout service starts returning 502 errors shortly after a deployment. An engineer follows the alert back to a code change and collects the evidence in a report the next person on call can read.',
    stack: ['Next.js', 'TypeScript', 'Express', 'Coral', 'SQLite', 'Server-sent events'],
    input: ['Next.js workspace', 'Chat, incident view and SQL editor'],
    core: ['Express API', 'Classifies the investigation request'],
    branches: [
      ['Coral bridge', 'Queries connected tools'],
      ['Local analysis', 'SQL and root cause rules'],
      ['Incident store', 'SQLite and memory cache'],
    ],
    detail: 'Coral lets the server query tools like GitHub, Sentry and PagerDuty through a shared interface. The local language engine translates supported questions into SQL and applies rules to identify likely causes. A query guard checks SQL before execution. The anomaly watcher streams updates back to the browser as new signals arrive.',
    captions: ['Incident counts returned inside the investigation chat.', 'The investigation continues with a follow-up request.'],
  },
  {
    id: 'hawkeye', title: 'HawkEye', client: 'Academic project', year: '2026', color: '#FFBE83',
    github: github + 'HawkEye-AI-Security-Operations-Center',
    link: 'https://harshhhuu.github.io/HawkEye-AI-Security-Operations-Center/',
    description: 'A local security console for reviewing suspicious network traffic and comparing detection models.',
    question: 'Which alerts deserve attention?',
    story: 'HawkEye turns a batch of network flows into a review queue. Open a row to see how the models voted, which features look unusual and whether related activity appears elsewhere. An analyst can record a decision and simulate a response without changing the network.',
    stack: ['Python', 'Random Forest', 'XGBoost', 'Isolation Forest', 'UNSW-NB15'],
    input: ['Network flows', 'CSV import or sample batch'],
    core: ['Feature check', 'Selects a scoring method'],
    branches: [
      ['Full feature set', 'Two of three votes flag a flow'],
      ['Limited features', 'Batch Isolation Forest'],
    ],
    detail: 'With all 39 features, Random Forest, XGBoost and Isolation Forest each vote on the flow. With fewer features, a separate Isolation Forest looks for outliers within the batch, targeting 15%. Both paths feed the incident queue. Reference labels come in after scoring so the workbench can count false alarms and missed attacks independently.',
    captions: ['Operations overview with alert severity and the review queue.', 'ROC curves and a confusion matrix in the model workbench.'],
  },
  {
    id: 'pos-saas', title: 'Inventa POS', client: 'Retail platform', year: '2024', color: '#A8C5DA',
    github: 'https://github.com/harshhhuu/POS-Inventa-Point-of-Sale-for-Buisnesses',
    description: 'A point-of-sale system that connects the checkout counter to branch inventory and store reports.',
    question: 'Who gets the last item?',
    story: 'Two cashiers can put the same product in their carts while only one unit remains. When either cashier checks out, the server has to check stock at that specific branch before it can accept the order.',
    stack: ['React', 'Redux Toolkit', 'Java', 'Spring Boot', 'JPA', 'MySQL'],
    input: ['React client', 'Cashier and manager views'],
    core: ['Spring Boot API', 'Role and branch context'],
    branches: [
      ['Checkout', 'Order items and refunds'],
      ['Inventory', 'Stock by branch and product'],
      ['Reporting', 'Shift totals and store trends'],
    ],
    detail: 'The order service asks the inventory service to deduct each quantity. A database transaction locks the matching inventory rows for update, checks the available units and rejects an excessive deduction. MySQL holds the orders and stock records that support the branch and store dashboards.',
    captions: ['The cashier terminal with a product catalogue and cart.', 'Store sales and daily order totals in the admin dashboard.'],
  },
  {
    id: 'access-ai', title: 'AccessAI', client: 'Hackathon project', year: '2024', color: '#B5C9A8',
    github: github + 'Access---AI-AI-Powered-Digital-Accessibility-Platform',
    description: 'Web tools for people with disabilities, including sign language captions, image descriptions and text simplification.',
    question: 'How can people with disabilities navigate the web and communicate on video calls?',
    story: 'A reader can simplify a dense passage, ask for a description of an image or use voice commands to move through a page. In a sign call, the camera becomes an input device and the app can speak the recognized text aloud.',
    stack: ['React', 'Fastify', 'Prisma', 'PostgreSQL', 'MediaPipe', 'TensorFlow', 'WebSockets'],
    input: ['Browser', 'React tools and camera input'],
    core: ['Fastify gateway', 'HTTP and WebSocket requests'],
    branches: [
      ['Sign inference', 'Python and TensorFlow'],
      ['Language and vision', 'Hugging Face APIs'],
      ['Persistent data', 'Prisma and PostgreSQL'],
    ],
    detail: 'The sign workflow starts with MediaPipe locating hand landmarks in camera frames. The recognition model uses those points to classify gestures, which the interface presents as text or speech. Text and image requests take a separate path through the API, so a reader can use those tools without starting a camera session.',
    captions: ['The text simplifier for rewriting a passage in plain language.', 'The image describer turns visual content into text.'],
  },
  {
    id: 'aura-ai', title: 'Aura', client: 'Social media agent', year: '2025', color: '#E8B683',
    github: github + 'social-media-agent',
    description: 'A writing assistant that turns briefs, images and video into social posts for a person to review.',
    question: 'When is a draft ready to publish?',
    story: 'Give Aura a topic, a tone and an audience. Add a photo or a clip if the post needs visual context. The draft appears in a review queue where you can read it in full, approve it or reject it.',
    stack: ['Python', 'FastAPI', 'LangChain', 'Gemini', 'SerpAPI', 'Discord'],
    input: ['Content brief', 'Task, tone, audience and media'],
    core: ['FastAPI', 'Selects a generation path'],
    branches: [
      ['Text', 'LangChain and Google Search'],
      ['Image', 'Gemini vision analysis'],
      ['Video', 'Sampled frames for Gemini'],
    ],
    detail: 'The text agent can search for recent context before writing. For video, the processor samples three frames by default, so it can miss events between them. Every path writes a pending draft to a JSON queue. A background worker checks for approved posts and sends them through a Discord webhook.',
    captions: ['A sample GhostDesk brief and its pending draft.', 'The expanded review view with sample copy.'],
  },
  {
    id: 'aarogya-saathi', title: 'Aarogya Saathi', client: 'Android app', year: '2024–2026', color: '#9DE9C7',
    github: github + 'Aarogya-Saathi',
    description: 'An Android app for finding a doctor, booking a visit and keeping track of upcoming appointments.',
    question: 'When is my next appointment?',
    story: 'A patient looking for a cardiologist can filter the directory by specialty, choose a doctor and pick a date and time. After booking, they can check the visit from the home screen without searching for the doctor again.',
    stack: ['Flutter', 'Dart', 'Firebase Authentication', 'Cloud Firestore'],
    input: ['Doctor directory', 'Search by name, specialty or hospital'],
    core: ['Appointment manager', 'Matches the visit to the signed-in user'],
    branches: [
      ['Booking', 'Check for a matching visit'],
      ['Cloud Firestore', 'Save the doctor, date and time'],
      ['Upcoming visits', 'Show the next appointment first'],
    ],
    detail: 'Before saving a booking, the app checks whether the same user already has a visit with that doctor at that date and time. When the patient opens their appointments, the app filters out past visits and sorts the rest by time. This check catches repeat entries for one patient. It does not verify availability with a hospital.',
    captions: ['The specialist directory and appointment calendar.', 'Booking confirmation and the upcoming visit on the home screen.'],
  },
  {
    id: 'activelife', title: 'ActiveLife', client: 'Android app', year: '2025', color: '#C4EF89',
    github: 'https://github.com/harshhhuu/ActiveLife---Fitness-Tracker',
    description: 'An Android fitness app with illustrated exercises, a step counter and a daily water log.',
    question: 'How much did I move today?',
    story: 'Start with a muscle group and open an exercise to see how to perform it. Between workouts, the phone counts steps toward a daily goal. After a walk, log a glass of water and see how today compares with the rest of the week.',
    stack: ['Flutter', 'Dart', 'sensors_plus', 'Firebase Authentication', 'Cloud Firestore'],
    input: ['Android phone', 'Motion readings and water entries'],
    core: ['Flutter dashboard', 'Tracks progress toward daily goals'],
    branches: [
      ['Pedometer', 'Count steps by hour'],
      ['Hydration', 'Record drinks in millilitres'],
      ['Cloud Firestore', 'Store goals and activity by user'],
    ],
    detail: 'The pedometer listens to the phone’s accelerometer. When movement crosses a threshold, the app counts a step only if more than 350 milliseconds have passed since the last one. It groups steps by hour and keeps a separate seven-day history for water intake.',
    captions: ['The exercise library and instructions for lateral raises.', 'The pedometer and a weekly view of water intake.'],
  },
];

export const PROJECTS: Project[] = studies.map((study, i) => ({
  ...study,
  slug: study.id,
  index: String(i + 1).padStart(2, '0'),
  image: '/images/' + study.id + (i < 3 ? '.jpg' : '-film.jpg'),
  film: filmBase + study.id + '.mp4',
  preview: filmBase + study.id + '-preview.mp4',
}));

export const FEATURED_PROJECTS = PROJECTS.filter(({ id }) =>
  ['ghostdesk', 'incisorai', 'hawkeye'].includes(id)
);
export const getProjectBySlug = (slug: string) => PROJECTS.find(p => p.slug === slug);
export const getOtherProjects = (slug: string) => PROJECTS.filter(p => p.slug !== slug);

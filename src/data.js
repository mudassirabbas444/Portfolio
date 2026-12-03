export const GITHUB_USER = 'mudassirabbas444'

export const PROJECTS = [
 {t:'Baileys (WhatsApp Web API)',k:'Backend',ic:'📡',a:'#00e0b8',d:'Maintained working fork of the open-source Baileys TypeScript library for talking to WhatsApp over WebSockets, with no browser needed. I merge upstream PRs and ship my own fixes, including ending device pairings that stall after pair-success and no longer misreporting unknown stream errors as a bad session.',s:['TypeScript','WebSockets','Protobuf','Signal protocol'],parts:[{role:'Upstream',repo:'Baileys',url:'https://github.com/WhiskeySockets/Baileys'}]},
 {t:'Learning Ecosystem App',k:'Mobile',ic:'📱',a:'#ff4d8d',d:'React Native app for students and instructors covering jobs, classes, events and content, with real-time chat via Pusher, Firebase push notifications and Redux state.',s:['React Native','Redux','Pusher','Firebase']},
 {t:'Hospital Platform',k:'Mobile',ic:'🏥',a:'#00e0b8',d:'Patient and staff apps for Android and iOS with Google Maps, push notifications, offline-first data and encrypted patient data handling.',s:['React Native','Google Maps','Offline-first','Encryption']},
 {t:'Hospital Admin Portal',k:'Web',ic:'🖥️',a:'#00b7ff',d:'Next.js admin portal on a NestJS and PostgreSQL backend with role-based access control and encryption.',s:['Next.js','NestJS','PostgreSQL','Supabase']},
 {t:'Streaming AI Interview Chatbot',k:'AI',ic:'🤖',a:'#ff4d8d',d:'Chatbot that streams interview-style responses in real time into the app, built with LLM APIs, prompt engineering and SSE.',s:['LLM APIs','Streaming','Prompting','Node.js']}
]

export const SKILLS = [
 ['📱 Mobile','--c1',['React Native','Android & iOS','Native Modules','Firebase FCM','Google Maps','Pusher','Socket.io','Deep Linking','Offline-first','Store releases']],
 ['🌐 Frontend','--c5',['React.js','Next.js','TypeScript','Tailwind CSS','Server Actions','SSR / SSG']],
 ['⚙️ Backend','--c3',['NestJS','Node.js','Express','FastAPI','Flask','GraphQL','WebSockets','JWT / RBAC']],
 ['🗄️ Databases','--c2',['PostgreSQL','Supabase','Prisma','TypeORM','MongoDB','Redis','pgvector','Firebase']],
 ['🧠 AI & LLM','--c4',['LangChain','LangGraph','RAG','OpenAI API','Claude API','Tool calling','Embeddings','Vector DBs','AI agents','Guardrails']],
 ['🚀 Workflow','--c1',['Claude Code','Cursor','Copilot','Git / GitHub','CI/CD','Docker','AWS S3','Zustand / Redux']]
]

export const EXPERIENCE = [
 {a:'--c1',time:'06/2025 - Present',title:'Mobile and AI Engineer',org:'AI Marks Lab, Islamabad',d:'Lead React Native development for a mobile ecosystem used by students and instructors, with real-time chat, push notifications and offline-friendly flows. Built a streaming AI chatbot and a role-gated incident-reporting assistant, backed by Node.js/NestJS, Supabase and PostgreSQL.'},
 {a:'--c3',time:'01/2023 - 05/2025',title:'Full Stack Developer',org:'DynamicSol, Multan',d:'Designed the NestJS, PostgreSQL and Supabase backend and the Next.js admin portal behind a hospital platform, shipped its Android and iOS apps, and added a LangChain + Pinecone RAG assistant for document search.'},
 {a:'--c2',time:'01/2022 - Present',title:'Freelance Full-Stack & React Native Developer',org:'Upwork, Remote',d:'Built mobile apps, web apps and admin portals for global clients with React Native, React.js, Next.js, NestJS and PostgreSQL, plus AI chatbots and RAG pipelines.'}
]

export const ROLES = ['React Native apps','Next.js platforms','NestJS backends','AI-powered features','RAG pipelines']


// Sort order: lower tier = shown first. 1 flagship full-stack products, 2 client-grade full-stack,
// 3 smaller full-stack apps and APIs, 4 older / academic work. Within a tier, newest push first.
export const TIERS = {
 'ai business os': 1, 'vendai pos': 1, 'tadex': 1, 'hbderp': 1, 'job agent': 1, 'earnx': 1, 'freelancehive': 1,
 'hospital platform': 2, 'learning ecosystem app': 2, 'hospital admin portal': 2, 'streaming ai interview chatbot': 2,
 'dealistan': 2, 'ghazali foods': 2, 'roi': 2, 'debatify': 2,
 'videomate': 3, 'chat app': 3, 'salemart': 3, 'baileys (whatsapp web api)': 3, 'job board api': 3, 'event booking api': 3, 'ecommerce website': 3,
 'airline reservation system': 4, 'hostel project': 4, 'hostel database': 4, 'store management system': 4, 'android food app': 4, 'lms': 4
}

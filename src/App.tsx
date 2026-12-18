import { useCallback, useState } from 'react';
import './App.css';
import Modal from './components/Modal';
import Footer from './components/Footer';
import Intro from './components/Intro'
import Animation from './components/Animation';
import WhatsAppButton from './components/WhatsAppButton';
import profileImage from './assets/shivansh-rana.jpeg';
import miniDocsDashboard from './assets/projects/mini-docs-dashboard.png';
import miniDocsEditor from './assets/projects/mini-docs-editor.png';
import modernRiwaazScreenshot from './assets/projects/modern-riwaaz-homepage.jpg';
import taskManagerScreenshot from './assets/projects/task-manager-login.jpg';
import feastFlowScreenshot from './assets/projects/feastflow-preview.jpg';
import chatAppScreenshot from './assets/projects/chat-app-preview.jpg';
import illiBidScreenshot from './assets/projects/illibid-preview.jpg';
import hrmsScreenshot from './assets/projects/hrms-preview.jpg';
import snabbHealthPreview from './assets/projects/snabbhealth-preview.png';

type Stage = {
  title: string;
  subtitle: string;
  summary: string;
  detail: string;
  x: string;
  y: string;
  skills: string[];
  highlights: string[];
};

type Project = {
  name: string;
  summary: string;
  description: string;
  contribution: string;
  technologies: string[];
  liveUrl?: string;
  sourceUrl?: string;
  image?: string;
  imageAlt?: string;
  imageFit?: 'contain';
  screenshots?: { src: string; alt: string }[];
  category?: 'Professional experience' | 'Personal project';
  visual: string;
  mark: string;
};

const journeyStages: Stage[] = [
  {
    title: 'Chitkara University',
    subtitle: 'B.Tech · Computer Science',
    summary: 'B.Tech in Computer Science & Engineering at Chitkara University.',
    detail: 'Built a foundation in computer science and engineering at Chitkara University.',
    x: '10%',
    y: '50%',
    skills: ['Computer Science', 'Problem solving', 'Software fundamentals'],
    highlights: ['B.Tech Computer Science & Engineering'],
  },
  {
    title: 'MERN Development',
    subtitle: 'Personal projects',
    summary: 'Turning full-stack fundamentals into practical web products.',
    detail: 'Built full-stack projects to practice product workflows, APIs, persistence, and responsive interfaces.',
    x: '30%',
    y: '50%',
    skills: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript'],
    highlights: ['Task and project workflows', 'Collaborative documents', 'Real-time chat'],
  },
  {
    title: 'Freelancing',
    subtitle: 'Modern Riwaaz',
    summary: 'Designed, developed, and deployed a website for a client.',
    detail: 'Worked with client requirements and delivered the Modern Riwaaz e-commerce website.',
    x: '50%',
    y: '50%',
    skills: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    highlights: ['Client-focused delivery', 'Modern Riwaaz'],
  },
  {
    title: 'SnabbTech',
    subtitle: 'Full Stack Developer · 6-month internship',
    summary: 'Contributed to production applications across multiple product teams.',
    detail: 'Worked across SnabbHealth, HRMS, Jason, and illiBID, contributing to feature development, maintenance, responsive interfaces, API integrations, authentication, and real-time functionality.',
    x: '70%',
    y: '50%',
    skills: ['React.js', 'Next.js', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'MySQL', 'REST APIs', 'Socket.IO', 'Docker', 'Git'],
    highlights: ['SnabbHealth', 'illiBID', 'Jason', 'HRMS'],
  },
  {
    title: 'What comes next',
    subtitle: 'Professional growth',
    summary: 'Keep learning, building, and contributing to thoughtful digital products.',
    detail: 'The next milestone is an ambition, not a finished achievement: keep growing as an engineer.',
    x: '90%',
    y: '50%',
    skills: ['Product development', 'Continuous learning'],
    highlights: ['Future ambition'],
  },
];

const skillGroups = [
  {
    name: 'Frontend',
    number: '01',
    description: 'Interfaces designed to feel clear, fast, and considered.',
    skills: [
      'React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3',
      'Tailwind CSS', 'Bootstrap', 'Redux', 'TanStack Query', 'Vite',
    ],
  },
  {
    name: 'Backend',
    number: '02',
    description: 'Application logic, APIs, and server-side workflows.',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'Socket.IO', 'Authentication & authorization'],
  },
  {
    name: 'Databases',
    number: '03',
    description: 'Working with persistent data across web applications.',
    skills: ['MongoDB', 'MySQL', 'MongoDB Atlas'],
  },
  {
    name: 'Tools & technology',
    number: '04',
    description: 'Testing, delivery, programming languages, and everyday development tools.',
    skills: [
      'Git', 'GitHub', 'GitLab', 'Docker', 'Jest', 'Supertest', 'React Testing Library',
      'Vercel', 'Render', 'Postman', 'Swagger/OpenAPI', 'Linux', 'VS Code',
      'Cloudinary', 'Brevo', 'C', 'C++', 'Java', 'Python', 'OpenCV', 'MERN',
    ],
  },
];

const projects: Project[] = [
  {
    name: 'Task Manager Tool',
    summary: 'A task and collaboration tool with role-based access, progress tracking, reports, and deadline alerts.',
    description:
      'A project and task management platform with owner, manager, and team-member roles, progress tracking, weekly reports, real-time chat, and automated deadline alerts, alongside project workflows, comments, attachments, notifications, and an admin dashboard.',
    contribution: 'Designed and built the full-stack application, task workflows, progress tracking, reporting, and deadline notifications.',
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'Docker'],
    liveUrl: 'https://task-manager-tool-olive.vercel.app/',
    sourceUrl: 'https://github.com/Shivanshrana1446/Task_manager_tool',
    image: taskManagerScreenshot,
    imageAlt: 'Task Manager project sign-in page from the live deployment',
    visual: 'tasks',
    mark: 'TM',
  },
  {
    name: 'Project Collaboration Tool',
    summary: 'Mini Docs is a collaborative document editor for creating, editing, and sharing documents.',
    description:
      'A collaborative document editor with rich-text editing, document sharing, file uploads, Markdown and PDF export, and a browser-based drawing and note-taking workflow.',
    contribution: 'Built the document editor experience and full-stack collaboration workflows.',
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO'],
    liveUrl: 'https://mini-docs-bslg.vercel.app',
    sourceUrl: 'https://github.com/Shivanshrana1446/mini_docs',
    image: miniDocsDashboard,
    imageAlt: 'Mini Docs dashboard screenshot from the project repository',
    screenshots: [
      { src: miniDocsDashboard, alt: 'Mini Docs dashboard showing document list and sharing controls' },
      { src: miniDocsEditor, alt: 'Mini Docs editor showing formatting controls and document workspace' },
    ],
    visual: 'docs',
    mark: 'MD',
  },
  {
    name: 'Real-Time Chat Application',
    summary: 'A full-stack chat product for real-time conversations and photo/video sharing.',
    description:
      'A MERN chat application with secure authentication, private and group conversations, real-time messaging and typing indicators, photo/video sharing, customizable chat templates, OTP integration through Brevo, message reactions and replies, search, profile settings, and an admin dashboard. Cloudinary supports media storage.',
    contribution: 'Built the real-time chat experience and supporting client and server workflows.',
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'Cloudinary', 'Brevo'],
    liveUrl: 'https://chat-app-nine-blond-30.vercel.app/',
    sourceUrl: 'https://github.com/Shivanshrana1446/chat_app',
    image: chatAppScreenshot,
    imageAlt: 'OurChat sign-in page from the live deployment',
    visual: 'chat',
    mark: '↗',
  },
  {
    name: 'Modern Riwaaz',
    summary: 'A client e-commerce website for a fine jewellery brand.',
    description:
      'A deployed full-stack storefront for Modern Riwaaz, with responsive customer-facing pages, dynamic product experiences, backend API integrations, and performance-focused improvements.',
    contribution: 'Translated client requirements into a deployed jewellery e-commerce website and collaborated on data flows, debugging, and feature updates.',
    technologies: ['React.js', 'Next.js', 'HTML5', 'CSS3', 'Node.js', 'Express.js', 'MongoDB', 'MySQL', 'Tailwind CSS'],
    liveUrl: 'https://www.modernriwaaz.in/',
    image: modernRiwaazScreenshot,
    imageAlt: 'Modern Riwaaz live storefront featuring jewellery products',
    visual: 'riwaaz',
    mark: 'MR',
  },
  {
    name: 'FeastFlow Food App',
    summary: 'A food ordering and restaurant management platform with multiple user roles.',
    description:
      'A full-stack food ordering and restaurant management application with customer, restaurant owner, delivery partner, and admin experiences.',
    contribution: 'Built the full-stack application and role-based product workflows.',
    technologies: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'Docker'],
    liveUrl: 'https://feast-flow-food-app.vercel.app/',
    sourceUrl: 'https://github.com/Shivanshrana1446/FeastFlow_food_app',
    image: feastFlowScreenshot,
    imageAlt: 'FeastFlow homepage showing its food delivery service',
    category: 'Personal project',
    visual: 'food',
    mark: 'FF',
  },
  {
    name: 'SnabbHealth',
    summary: 'Healthcare SaaS product work completed during the SnabbTech internship.',
    description:
      'Developed full-stack product features, responsive interfaces, and API integrations for SnabbHealth.',
    contribution: 'Contributed to authentication, backend functionality, and production-oriented improvements.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'REST APIs'],
    image: snabbHealthPreview,
    imageAlt: 'SnabbHealth healthcare operations promotional preview',
    imageFit: 'contain',
    screenshots: [{ src: snabbHealthPreview, alt: 'SnabbHealth promotional image describing evolving healthcare operations' }],
    category: 'Professional experience',
    visual: 'health',
    mark: 'SH',
  },
  {
    name: 'illiBID',
    summary: 'Bidding platform work across buyer, seller, and admin experiences.',
    description:
      'Implemented features across buyer, seller, and admin workflows, including a new UI based on Figma designs, role-specific functionality, responsive interfaces, and API integrations.',
    contribution: 'Contributed to UI design implementation and feature enhancements as part of the SnabbTech internship team.',
    technologies: [],
    liveUrl: 'https://illibid.com/',
    image: illiBidScreenshot,
    imageAlt: 'illiBID buyer homepage featuring its bidding marketplace',
    screenshots: [{ src: illiBidScreenshot, alt: 'illiBID buyer homepage and bidding marketplace' }],
    category: 'Professional experience',
    visual: 'health',
    mark: 'IB',
  },
  {
    name: 'HRMS',
    summary: 'Human Resource Management System project work for employee and HR workflows.',
    description:
      'Worked on employee and HR workflows, frontend components, API integrations, and role-based functionality during the SnabbTech internship.',
    contribution: 'Contributed to HR workflows and role-based interfaces as part of the SnabbTech full-stack team.',
    technologies: [],
    liveUrl: 'https://hrms.snabbtech.com/',
    image: hrmsScreenshot,
    imageAlt: 'HRMS login page from the live deployment',
    screenshots: [{ src: hrmsScreenshot, alt: 'HRMS login page for the Human Resource Management System' }],
    category: 'Professional experience',
    visual: 'health',
    mark: 'HR',
  },
];

const additionalProjects: Project[] = [
  {
    name: 'Jason',
    summary: 'Adventure-sports booking platform with a live chat room for adventure seekers.',
    description: 'Developed booking-platform features and a live chat room, with responsive UI, API work, and real-time interaction.',
    contribution: 'Contributed to booking features and real-time user experiences during the SnabbTech internship.',
    technologies: [],
    visual: 'health',
    mark: 'JS',
  },
  {
    name: 'AI-Powered Expense Management',
    summary: 'Company expense management with AI-assisted review, automated reports, and spending insights.',
    description: 'A personal project focused on company expenses, AI-assisted expense examination, reporting, and spending insights.',
    contribution: 'Built expense-management workflows around review, reporting, and spending insights.',
    technologies: [],
    visual: 'health',
    mark: 'AE',
  },
  {
    name: 'Amazon Clone',
    summary: 'A MERN e-commerce project with authentication, product browsing, and a shopping cart.',
    description:
      'A full-stack e-commerce clone featuring user authentication, a product catalog, search, a shopping cart, and checkout.',
    contribution: 'Built the storefront and supporting full-stack e-commerce workflows.',
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Redux'],
    sourceUrl: 'https://github.com/Shivanshrana1446/Amazon-Clone-MERN',
    visual: 'commerce',
    mark: 'AM',
  },
  {
    name: 'Talleflow Clone',
    summary: 'A website clone focused on scroll animation, transitions, and interactive motion.',
    description:
      'A frontend project exploring scroll-driven animation and interaction patterns inspired by Talleflow.',
    contribution: 'Built the responsive interface and animation experience.',
    technologies: ['React', 'Tailwind CSS', 'Framer Motion'],
    liveUrl: 'https://talleflow-clone-animation-bm1k.vercel.app/',
    sourceUrl: 'https://github.com/Shivanshrana1446/talleflow_clone_animation',
    visual: 'motion',
    mark: 'TF',
  },
  {
    name: 'Drawing Notes Web',
    summary: 'A browser-based space for drawing and organizing notes.',
    description:
      'An interactive drawing and note-taking application focused on a smooth canvas-based experience.',
    contribution: 'Built the browser-based drawing and note-taking interface.',
    technologies: ['React', 'JavaScript', 'Tailwind CSS'],
    liveUrl: 'https://drawing-notes-web.vercel.app/',
    sourceUrl: 'https://github.com/Shivanshrana1446/Drawing-notes-web',
    visual: 'drawing',
    mark: 'DN',
  },
  {
    name: 'Face Recognition Attendance System',
    summary: 'A desktop attendance project built with Python, OpenCV, and Tkinter.',
    description:
      'A desktop application that detects and recognizes faces to record attendance, with data stored in a CSV file.',
    contribution: 'Built the desktop interface and face-recognition attendance workflow.',
    technologies: ['Python', 'OpenCV', 'Tkinter'],
    visual: 'vision',
    mark: 'CV',
  },
];

const experience = [
  {
    role: 'Full Stack Developer Intern',
    organization: 'SnabbTech',
    duration: '6-month internship',
    description:
      'Worked across production web applications and SaaS products, supporting feature development, maintenance, responsive interfaces, API integrations, and improvements.',
    projects: ['SnabbHealth', 'illiBID', 'Jason', 'HRMS'],
  },
  {
    role: 'Freelance Full Stack Developer',
    organization: 'Modern Riwaaz',
    duration: 'Client project',
    description:
      'Translated client requirements into a deployed e-commerce website for a fine jewellery brand.',
    projects: ['Modern Riwaaz'],
  },
];

const interests = [
  'Himalayan trekking',
  'Fitness & strength training',
  'Technology & product development',
  'Content creation',
  'Travel',
  'Photography',
];

function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeStageIndex, setActiveStageIndex] = useState(0);

  const closeProjectModal = useCallback(() => setSelectedProject(null), []);

  return (
    <div className="portfolio-shell" id="top">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="site-header">
        <a className="brand-mark" href="#top" aria-label="Shivansh Rana, home">
          <span className="brand-mark__icon">SR</span>
          <span className="brand-mark__name">Shivansh Rana</span>
        </a>
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#journey">Journey</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="header-contact" href="mailto:ranashivansh70@gmail.com">
          Let&apos;s talk <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main id="main-content">
        <section className="hero-section content-width" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">
              <span className="status-dot" aria-hidden="true" />
              Full Stack Developer
            </p>
            <h1 id="hero-title">
              Turning Ideas Into <span>Scalable Digital Experiences.</span>
            </h1>
            <p className="hero-intro">
              I&apos;m Shivansh Rana, a full-stack developer with professional
              experience building production-oriented web applications and SaaS
              products. I work across responsive interfaces, APIs, real-time
              features, and cloud deployments.
            </p>
            <div className="hero-actions">
              <a className="button button--primary" href="/shivansh-rana-resume.pdf" download="Shivansh-Rana-Resume.pdf">
                Download Resume <span aria-hidden="true">↓</span>
              </a>
              <a className="button button--quiet" href="#projects">
                View projects <span aria-hidden="true">↘</span>
              </a>
              <Intro />
            </div>
            <div className="hero-socials" aria-label="Social profiles">
              <a href="https://www.linkedin.com/in/shivansh-rana-81051b249" target="_blank" rel="noopener noreferrer">
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
              <a href="https://github.com/Shivanshrana1446" target="_blank" rel="noopener noreferrer">
                GitHub <span aria-hidden="true">↗</span>
              </a>
              <a href="mailto:ranashivansh70@gmail.com">Email <span aria-hidden="true">↗</span></a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-visual__halo" aria-hidden="true" />
            <div className="hero-visual__grid" aria-hidden="true" />
            <img
              className="hero-visual__image"
              src={profileImage}
              alt="Portrait of Shivansh Rana"
              fetchPriority="high"
            />
            <div className="hero-visual__caption">
              <span className="caption-kicker">CURRENT CHECKPOINT</span>
              <strong>SnabbTech · Level 04</strong>
              <span>Full Stack Developer Internship</span>
            </div>
            <span className="hero-float hero-float--one">React</span>
            <span className="hero-float hero-float--two">Node.js</span>
            <span className="hero-float hero-float--three">MongoDB</span>
            <span className="hero-visual__orbit" aria-hidden="true" />
          </div>
        </section>

        <section className="journey-section section-block" id="journey" aria-labelledby="journey-title">
          <div className="content-width">
            <div className="section-heading">
              <p className="eyebrow">01 / Career journey</p>
              <h2 id="journey-title">A path built one level at a time.</h2>
              <p>
                Scroll through five real milestones, from university foundations
                to professional growth. The story reverses naturally as you scroll back.
              </p>
            </div>

            <Animation
              setActiveStageIndex={setActiveStageIndex}
              activeStageIndex={activeStageIndex}
              journeyStages={journeyStages}
            />
          </div>
        </section>

        <section className="skills-section section-block content-width" id="skills" aria-labelledby="skills-title">
          <div className="section-heading section-heading--row">
            <div>
              <p className="eyebrow">02 / Skills</p>
              <h2 id="skills-title">Tools for the whole stack.</h2>
            </div>
            <p>Grouped by where they fit in the products I build.</p>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group) => (
              <article className="skill-card" key={group.name}>
                <div className="skill-card__top">
                  <span>{group.number}</span>
                  <span className="skill-card__arrow" aria-hidden="true">↗</span>
                </div>
                <h3>{group.name}</h3>
                <p>{group.description}</p>
                <ul className="tag-list">
                  {group.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="experience-section section-block" id="experience" aria-labelledby="experience-title">
          <div className="content-width experience-layout">
            <div className="section-heading experience-heading">
              <p className="eyebrow">03 / Experience</p>
              <h2 id="experience-title">From client work to production teams.</h2>
              <p>
                Practical delivery, thoughtful collaboration, and hands-on
                full-stack work across client and product environments.
              </p>
            </div>
            <div className="experience-list">
              {experience.map((item, index) => (
                <article className="experience-card" key={item.organization}>
                  <div className="experience-card__index">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                  <div className="experience-card__body">
                    <div className="experience-card__meta">
                      <span>{item.duration}</span>
                      <span>{item.organization}</span>
                    </div>
                    <h3>{item.role}</h3>
                    <p>{item.description}</p>
                    <ul className="experience-projects" aria-label={`${item.organization} projects`}>
                      {item.projects.map((project) => <li key={project}>{project}</li>)}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="projects-section section-block content-width" id="projects" aria-labelledby="projects-title">
          <div className="section-heading section-heading--row">
            <div>
              <p className="eyebrow">04 / Selected work</p>
              <h2 id="projects-title">Products shaped by real problems.</h2>
            </div>
            <p>Build details, stack, and available live/source links.</p>
          </div>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.name}>
                <div className={`project-visual project-visual--${project.visual}`}>
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt ?? `${project.name} screenshot`}
                      className={project.imageFit === 'contain' ? 'project-visual__image--contain' : undefined}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <div className="project-artwork" aria-hidden="true">
                      <span className="project-artwork__label">SELECTED WORK · {String(index + 1).padStart(2, '0')}</span>
                      <span className="project-artwork__mark">{project.mark}</span>
                      <span className="project-artwork__line project-artwork__line--one" />
                      <span className="project-artwork__line project-artwork__line--two" />
                      <span className="project-artwork__orb project-artwork__orb--one" />
                      <span className="project-artwork__orb project-artwork__orb--two" />
                    </div>
                  )}
                  <span className="project-card__count">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <div className="project-card__body">
                  <div className="project-card__heading">
                    <div>
                      <p className="project-card__type">
                        {project.category ?? 'Featured project'}
                      </p>
                      <h3>{project.name}</h3>
                    </div>
                    <button
                      className="project-detail-button"
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`View details for ${project.name}`}
                    >
                      ↗
                    </button>
                  </div>
                  <p className="project-card__summary">{project.summary}</p>
                  {project.technologies.length > 0 && (
                  <ul className="tag-list tag-list--compact">
                    {project.technologies.map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>
                  )}
                  <div className="project-card__links">
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        Live site <span aria-hidden="true">↗</span>
                      </a>
                    )}
                    {project.sourceUrl && (
                      <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer">
                        Source code <span aria-hidden="true">↗</span>
                      </a>
                    )}
                    {!project.liveUrl && !project.sourceUrl && (
                      <span className="project-card__private">Internship project</span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="more-work">
            <div className="more-work__heading">
              <h3>More projects &amp; professional work</h3>
              <p>Additional personal work and SnabbTech internship projects.</p>
            </div>
            <div className="more-work__grid">
              {additionalProjects.map((project) => (
                <article className="more-project" key={project.name}>
                  <div className="more-project__mark" aria-hidden="true">{project.mark}</div>
                  <div className="more-project__content">
                    <h4>{project.name}</h4>
                    <p>{project.summary}</p>
                    <div className="more-project__links">
                      {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">Live ↗</a>
                      )}
                      {project.sourceUrl && (
                        <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer">Source ↗</a>
                      )}
                      <button type="button" onClick={() => setSelectedProject(project)}>Details</button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="education-section section-block" id="education" aria-labelledby="education-title">
          <div className="content-width education-layout">
            <div className="section-heading">
              <p className="eyebrow">05 / Education</p>
              <h2 id="education-title">The foundation behind the work.</h2>
            </div>
            <article className="education-card">
              <div className="education-card__symbol" aria-hidden="true">C</div>
              <div className="education-card__main">
                <p className="eyebrow">Chitkara University</p>
                <h3>B.Tech, Computer Science &amp; Engineering</h3>
              </div>
            </article>
          </div>
        </section>

        <section className="interests-section section-block content-width" aria-labelledby="interests-title">
          <div className="section-heading">
            <p className="eyebrow">Beyond the screen</p>
            <h2 id="interests-title">Curiosity travels with me.</h2>
          </div>
          <ul className="interest-list">
            {interests.map((interest, index) => (
              <li key={interest}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                {interest}
              </li>
            ))}
          </ul>
        </section>

        <section className="contact-section section-block content-width" id="contact" aria-labelledby="contact-title">
          <div className="contact-card">
            <div className="contact-card__glow" aria-hidden="true" />
            <div className="contact-card__copy">
              <p className="eyebrow">06 / Contact</p>
              <h2 id="contact-title">Let&apos;s build something meaningful.</h2>
              <p>
                Have a product idea, a team to join, or a problem worth solving?
                I&apos;d be glad to hear about it.
              </p>
            </div>
            <a className="button button--primary contact-card__cta" href="mailto:ranashivansh70@gmail.com">
              Get in touch <span aria-hidden="true">↗</span>
            </a>
            <div className="contact-links">
              <a href="mailto:ranashivansh70@gmail.com">ranashivansh70@gmail.com</a>
              <a href="tel:+919786076809">+91 79860 78609</a>
              <a href="https://www.linkedin.com/in/shivansh-rana-81051b249" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="https://github.com/Shivanshrana1446" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href="/shivansh-rana-resume.pdf" download="Shivansh-Rana-Resume.pdf">Download Resume</a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
      {selectedProject && (
        <Modal project={selectedProject} onClose={closeProjectModal} />
      )}
    </div>
  );
}

export default App;

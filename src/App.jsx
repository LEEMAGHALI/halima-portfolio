import "./App.css";

const profile = {
  name: "Halimatu Mohammed Gali",
  title: "Software Developer & Data Scientist",
  tagline:
    "I build digital experiences, explore data, and create technology that solves real-world problems.",
  email: "halimamohammed672@gmail.com",
  github: "https://github.com/LEEMAGHALI",
  linkedin: "http://www.linkedin.com/in/halimatu-mohammed-gali-5b7789200",
  instagram: "https://www.instagram.com/halima._builds/",
};

const projects = [
  {
    name: "Snap2Study",
    category: "AI · Education",
    description:
      "An AI-powered study platform that transforms learning materials into summaries, quizzes, and flashcards.",
    tech: ["React", "Gemini API", "Vercel"],
    link: "https://snap2study-eight.vercel.app/",
    github: "",
    number: "01",
  },
  {
    name: "Opportunity 360 Africa",
    category: "Web Development",
    description:
      "A platform connecting Africans with scholarships, internships, and opportunities to grow their careers.",
    tech: ["React", "Supabase", "Vercel"],
    link: "https://opportunity-360-africa.vercel.app/",
    github: "",
    number: "02",
  },
  {
    name: "PAM'Z Beauty",
    category: "Full-Stack Development",
    description:
      "A salon booking and management system designed to simplify appointments and business operations.",
    tech: ["React", "Supabase"],
    link: "https://pamz-hair-works.vercel.app/",
    github: "",
    number: "03",
  },
  {
    name: "ImageZip",
    category: "Web Development · Tools",
    description:
      "An online image compression tool built as part of my 30 Days of Building Online Tools challenge.",
    tech: ["React", "JavaScript"],
    link: "https://image-zip-navy.vercel.app/",
    github: "",
    number: "04",
  },
  {
    name: "Brew & Bloom",
    category: "Web Development · Hospitality",
    description:
      "A beautifully designed website for a coffee and floral brand, combining a welcoming digital experience with an elegant visual identity.",
    tech: ["React", "JavaScript", "Vercel"],
    link: "https://brew-and-bloom-rust.vercel.app/",
    github: "",
    number: "05",
  },
  {
    name: "Glow Hair Studio",
    category: "Web Development · Beauty",
    description:
      "A modern website for a hair studio, designed to showcase its brand and provide customers with an engaging online experience.",
    tech: ["React", "JavaScript", "Vercel"],
    link: "https://glow-hair-studio.vercel.app/",
    github: "",
    number: "06",
  },
  {
    name: "Ownit",
    category: "Web Development · Entrepreneurship",
    description:
      "A platform concept designed to help business owners create and manage their own online stores.",
    tech: ["Next.js", "React", "Tailwind CSS"],
    link: "",
    github: "",
    number: "07",
  },
  {
    name: "Deen Anchor",
    category: "Web Development · Islamic Lifestyle",
    description:
      "A digital experience for daily morning and evening adhkar, designed to support consistency in remembrance and worship.",
    tech: ["React", "Supabase", "PWA"],
    link: "https://deen-anchor.vercel.app/",
    github: "",
    number: "08",
  },
];

const skills = [
  "React",
  "JavaScript",
  "HTML & CSS",
  "Python",
  "SQL",
  "Data Science",
  "Machine Learning",
  "Data Analytics",
  "Supabase",
  "Git & GitHub",
  "Vercel",
  "AI Tools",
];

const experiences = [
  {
    role: "Data Science Instructor",
    organization: "Coding Ladies Academy",
    period: "Jan 2026 – Jul 2026",
    description:
      "Teaching data science concepts and supporting learners as they develop practical technical skills.",
  },
  {
    role: "Programs & Career Lead",
    organization: "Divaloper Alumni Network",
    period: "",
    description:
      "Supporting career development and professional growth within a women-in-tech community.",
  },
  {
    role: "Ambassador & Mentor",
    organization: "Women in Data Science Accra",
    period: "",
    description:
      "Mentoring aspiring data professionals and supporting women pursuing opportunities in data science.",
  },
];

function ExternalArrow() {
  return (
    <span className="external-arrow" aria-hidden="true">
      ↗
    </span>
  );
}

function SocialLinks() {
  return (
    <div className="social-links">
      <a href={profile.github} target="_blank" rel="noreferrer">
        GitHub <ExternalArrow />
      </a>
      <a href={profile.linkedin} target="_blank" rel="noreferrer">
        LinkedIn <ExternalArrow />
      </a>
      <a href={profile.instagram} target="_blank" rel="noreferrer">
        Instagram <ExternalArrow />
      </a>
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-top">
        <span className="project-number">{project.number}</span>
        <span className="project-category">{project.category}</span>
      </div>

      <div className="project-content">
        <h3>{project.name}</h3>
        <p>{project.description}</p>

        <div className="tech-list">
          {project.tech.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
      </div>

      <div className="project-links">
        {project.link && (
          <a href={project.link} target="_blank" rel="noreferrer">
            View live project <ExternalArrow />
          </a>
        )}

        {project.github && (
          <a href={project.github} target="_blank" rel="noreferrer">
            GitHub <ExternalArrow />
          </a>
        )}

        {!project.link && !project.github && (
          <span className="project-coming-soon">
            Project details coming soon
          </span>
        )}
      </div>
    </article>
  );
}

function App() {
  return (
    <>
      <header className="navbar">
        <a href="#home" className="brand">
          HMG<span>.</span>
        </a>

        <nav>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact" className="nav-contact">
            Let's talk <ExternalArrow />
          </a>
        </nav>
      </header>

      <main>
        {/* HERO */}
        <section className="hero section" id="home">
          <div className="hero-copy">
            <div className="availability">
              <span className="availability-dot" />
              Open to opportunities & collaborations
            </div>

            <p className="eyebrow">HELLO, I'M HALIMATU</p>

            <h1>
              I turn ideas into
              <span> digital experiences.</span>
            </h1>

            <p className="hero-description">{profile.tagline}</p>

            <div className="hero-actions">
              <a href="#projects" className="button button-primary">
                Explore my work <ExternalArrow />
              </a>
              <a href="#contact" className="button button-secondary">
                Get in touch
              </a>
            </div>

            <SocialLinks />
          </div>

          <div className="hero-visual">
            <div className="hero-image-frame">
              <div className="hero-image-placeholder">
                <img
                  src="/profile.jpg"
                  alt="Halimatu Mohammed Gali"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
                <div className="image-fallback">
                  <span>H</span>
                  <p>YOUR PHOTO HERE</p>
                </div>
              </div>

              <div className="floating-card">
                <span>✦</span>
                <div>
                  <strong>Building with purpose</strong>
                  <p>Code · Data · Creativity</p>
                </div>
              </div>
            </div>
            <div className="hero-decoration">H</div>
          </div>

          <div className="hero-bottom">
            <span>BASED IN GHANA</span>
            <span>SOFTWARE · DATA · INNOVATION</span>
            <a href="#about">SCROLL TO EXPLORE ↓</a>
          </div>
        </section>

        {/* ABOUT */}
        <section className="section about-section" id="about">
          <div className="section-heading">
            <span className="section-label">01 / ABOUT ME</span>
            <h2>
              Curious mind.
              <br />
              <span>Purpose-driven builder.</span>
            </h2>
          </div>

          <div className="about-grid">
            <div className="about-intro">
              <p>
                I'm Halimatu Mohammed Gali, a software developer and data
                scientist passionate about building meaningful digital
                experiences.
              </p>

              <p>
                My work brings together technology, data, and creativity. I
                enjoy turning ideas into practical solutions, from web
                applications and AI-powered tools to platforms that help people
                learn and grow.
              </p>

              <p>
                Beyond building, I am passionate about teaching, mentoring,
                and supporting more women to explore opportunities in
                technology.
              </p>
            </div>

            <div className="about-highlight">
              <div>
                <span className="highlight-number">01</span>
                <h3>Software Development</h3>
                <p>Creating responsive, user-focused web applications.</p>
              </div>
              <div>
                <span className="highlight-number">02</span>
                <h3>Data & AI</h3>
                <p>Using data and intelligent tools to solve problems.</p>
              </div>
              <div>
                <span className="highlight-number">03</span>
                <h3>Teaching & Mentorship</h3>
                <p>Helping people build skills and grow in technology.</p>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section className="section projects-section" id="projects">
          <div className="section-heading">
            <span className="section-label">02 / SELECTED WORK</span>
            <h2>
              Things I've <span>built.</span>
            </h2>
            <p>
              A selection of projects where I've explored ideas, solved
              problems, and brought digital experiences to life.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section className="section skills-section" id="skills">
          <div className="section-heading">
            <span className="section-label">03 / TOOLKIT</span>
            <h2>
              My technical <span>toolkit.</span>
            </h2>
            <p>
              Technologies and tools I use to build, analyze, and create.
            </p>
          </div>

          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-item" key={skill}>
                <span>✦</span>
                {skill}
              </div>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section className="section experience-section" id="experience">
          <div className="section-heading">
            <span className="section-label">04 / EXPERIENCE</span>
            <h2>
              Learning, leading
              <br />
              <span>and making an impact.</span>
            </h2>
          </div>

          <div className="experience-list">
            {experiences.map((experience, index) => (
              <article className="experience-item" key={experience.role}>
                <span className="experience-index">0{index + 1}</span>

                <div>
                  <h3>{experience.role}</h3>
                  <p className="experience-org">{experience.organization}</p>
                  <p className="experience-description">
                    {experience.description}
                  </p>
                </div>

                {experience.period && (
                  <span className="experience-period">
                    {experience.period}
                  </span>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section className="section contact-section" id="contact">
          <div className="contact-content">
            <span className="section-label">05 / LET'S CONNECT</span>

            <h2>
              Have an idea?
              <br />
              <span>Let's build something.</span>
            </h2>

            <p>
              Whether you have a project, an opportunity, or simply want to
              connect, I'd love to hear from you.
            </p>

            <a
              href={`mailto:${profile.email}`}
              className="button button-primary contact-button"
            >
              Send me an email <ExternalArrow />
            </a>

            <SocialLinks />
          </div>

          <div className="contact-decoration" aria-hidden="true">
            ✳
          </div>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="brand">
          HMG<span>.</span>
        </a>
        <p>Designed & built by Halimatu Mohammed Gali</p>
        <p>© {new Date().getFullYear()} All rights reserved.</p>
      </footer>
    </>
  );
}

export default App;
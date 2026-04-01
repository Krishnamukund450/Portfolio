import { motion } from 'framer-motion';
import { RESUME_DATA } from '../data/resume';
import { Mail, Award, Globe, Trophy, ExternalLink, FileUser, Download, Send } from 'lucide-react';

/* ========== Inline SVG Icons (brand icons removed from lucide-react) ========== */
const GithubIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={props.size || 16} height={props.size || 16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={props.size || 16} height={props.size || 16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

/* ========== Animation Variants ========== */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.15 }
  }
};

const staggerItem = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
};

/* ========== Section Heading Component ========== */
const SectionHeading = ({ number, title }) => (
  <div className="section-heading">
    <span className="heading-number">{number}</span>
    <div className="heading-line" />
    <h2>{title}</h2>
  </div>
);

/* ===========================
   HERO SECTION
   =========================== */
export const Hero = () => (
  <motion.section
    className="hero-section"
    initial="hidden"
    animate="visible"
    variants={{
      hidden: { opacity: 0 },
      visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.3 } }
    }}
  >
    <motion.div
      className="hero-label"
      variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0, transition: { duration: 0.6 } } }}
    >
      &lt; HELLO WORLD /&gt;
    </motion.div>

    <motion.h1
      className="hero-name text-gradient"
      variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } } }}
    >
      {RESUME_DATA.name}
    </motion.h1>

    <motion.h2
      className="hero-title"
      variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7 } } }}
    >
      {RESUME_DATA.title}
    </motion.h2>

    <motion.p
      className="hero-summary"
      variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.8, delay: 0.1 } } }}
    >
      {RESUME_DATA.summary}
    </motion.p>

    <motion.div
      className="hero-links"
      variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
    >
      <a href={`mailto:${RESUME_DATA.email}`} className="hero-link" id="hero-email">
        <Mail size={16} /> Email
      </a>
      <a href={RESUME_DATA.links.github} target="_blank" rel="noreferrer" className="hero-link" id="hero-github">
        <GithubIcon size={16} /> GitHub
      </a>
      <a href={RESUME_DATA.links.linkedin} target="_blank" rel="noreferrer" className="hero-link" id="hero-linkedin">
        <LinkedinIcon size={16} /> LinkedIn
      </a>
      <a href={RESUME_DATA.links.resumeFile} download className="hero-link" id="hero-resume" style={{ borderColor: 'var(--accent-purple)', color: 'var(--accent-purple)' }}>
        <Download size={16} /> Resume
      </a>
    </motion.div>

    <motion.div
      className="hero-scroll-indicator"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2, duration: 1 }}
    >
      <span>SCROLL</span>
      <div className="scroll-line" />
    </motion.div>
  </motion.section>
);

/* ===========================
   SKILLS SECTION
   =========================== */
export const Skills = () => (
  <motion.section
    className="content-section"
    id="skills"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.15 }}
    variants={staggerContainer}
  >
    <motion.div variants={staggerItem}>
      <SectionHeading number="01" title="Technical Skills" />
    </motion.div>

    <motion.div className="glass-panel" variants={staggerItem}>
      {Object.entries(RESUME_DATA.skills).map(([category, skills], idx) => (
        <div key={idx} style={{ marginBottom: idx < Object.keys(RESUME_DATA.skills).length - 1 ? '1.5rem' : 0 }}>
          <div className="skill-category-title">{category}</div>
          <div className="skill-tags-container">
            {skills.map((skill, sIdx) => (
              <motion.span
                key={sIdx}
                className="skill-tag"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </div>
      ))}
    </motion.div>
  </motion.section>
);

/* ===========================
   PROJECTS SECTION
   =========================== */
const accentColors = ['var(--accent-cyan)', 'var(--accent-purple)', 'var(--accent-pink)'];

export const Projects = () => (
  <motion.section
    className="content-section"
    id="projects"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.1 }}
    variants={staggerContainer}
  >
    <motion.div variants={staggerItem}>
      <SectionHeading number="02" title="Featured Projects" />
    </motion.div>

    <div className="projects-grid">
      {RESUME_DATA.projects.map((proj, idx) => (
        <motion.div
          key={idx}
          className="glass-panel project-card"
          variants={staggerItem}
          whileHover={{ x: 6 }}
          transition={{ duration: 0.3 }}
        >
          <div
            className="project-accent"
            style={{ background: `linear-gradient(180deg, ${accentColors[idx % 3]}, transparent)` }}
          />
          <div className="project-content">
            <div className="project-header">
              {proj.link ? (
                <a 
                  href={proj.link} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="project-link-wrapper"
                  style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'inherit' }}
                >
                  <h3 style={{ transition: 'color 0.3s ease' }}>{proj.title}</h3>
                  <ExternalLink size={16} style={{ opacity: 0.6 }} />
                </a>
              ) : (
                <h3>{proj.title}</h3>
              )}
              <span className="project-year">{proj.year}</span>
            </div>
            <ul className="project-points">
              {proj.points.map((point, pIdx) => (
                <li key={pIdx}>{point}</li>
              ))}
            </ul>
          </div>
        </motion.div>
      ))}
    </div>
  </motion.section>
);

/* ===========================
   EXPERIENCE SECTION
   =========================== */
export const Experience = () => (
  <motion.section
    className="content-section"
    id="experience"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.1 }}
    variants={staggerContainer}
  >
    <motion.div variants={staggerItem}>
      <SectionHeading number="03" title="Experience" />
    </motion.div>

    <motion.div className="timeline-container" variants={staggerItem}>
      {RESUME_DATA.experience.map((exp, idx) => (
        <div key={idx} className="glass-panel timeline-card">
          <div className="timeline-role">{exp.role}</div>
          <div className="timeline-meta">
            {exp.company} — {exp.duration}
          </div>
          <ul className="timeline-points">
            {exp.points.map((pt, pIdx) => <li key={pIdx}>{pt}</li>)}
          </ul>
        </div>
      ))}
    </motion.div>
  </motion.section>
);

/* ===========================
   EDUCATION SECTION
   =========================== */
export const Education = () => (
  <motion.section
    className="content-section"
    id="education"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.1 }}
    variants={staggerContainer}
  >
    <motion.div variants={staggerItem}>
      <SectionHeading number="04" title="Education" />
    </motion.div>

    <motion.div className="timeline-container" variants={staggerItem}>
      {RESUME_DATA.education.map((edu, idx) => (
        <div key={idx} className="glass-panel edu-card">
          <div className="edu-degree">{edu.degree}</div>
          <div className="edu-institution">{edu.institution}</div>
          <div className="edu-meta">
            <span className="edu-year">{edu.year}</span>
            <span className="edu-score">{edu.score}</span>
          </div>
        </div>
      ))}
    </motion.div>
  </motion.section>
);

/* ===========================
   EXTRAS SECTION (Certifications, Languages, Achievements)
   =========================== */
export const Extras = () => (
  <motion.section
    className="content-section"
    id="extras"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.2 }}
    variants={staggerContainer}
  >
    <motion.div variants={staggerItem}>
      <SectionHeading number="05" title="Beyond Code" />
    </motion.div>

    <div className="extras-grid">
      <motion.div className="glass-panel extra-card" variants={staggerItem}>
        <div className="extra-icon"><Award size={24} style={{ color: 'var(--accent-cyan)' }} /></div>
        <div className="extra-title">Certifications</div>
        <div className="extra-items">
          {RESUME_DATA.certifications.map((cert, idx) => (
            <span key={idx}>{cert}</span>
          ))}
        </div>
      </motion.div>

      <motion.div className="glass-panel extra-card" variants={staggerItem}>
        <div className="extra-icon"><Globe size={24} style={{ color: 'var(--accent-purple)' }} /></div>
        <div className="extra-title">Languages</div>
        <div className="extra-items">
          {RESUME_DATA.languages.map((lang, idx) => (
            <span key={idx}>{lang}</span>
          ))}
        </div>
      </motion.div>

      <motion.div className="glass-panel extra-card" variants={staggerItem}>
        <div className="extra-icon"><Trophy size={24} style={{ color: 'var(--accent-pink)' }} /></div>
        <div className="extra-title">Achievements</div>
        <div className="extra-items">
          {RESUME_DATA.achievements.map((ach, idx) => (
            <span key={idx}>{ach}</span>
          ))}
        </div>
      </motion.div>
    </div>
  </motion.section>
);

/* ===========================
   CONTACT SECTION
   =========================== */
export const Contact = () => (
  <motion.section
    className="content-section"
    id="contact"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.2 }}
    variants={staggerContainer}
    style={{ textAlign: 'center', paddingBottom: '8rem' }}
  >
    <motion.div variants={staggerItem}>
      <SectionHeading number="06" title="Get In Touch" />
    </motion.div>

    <motion.div className="glass-panel" variants={staggerItem} style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-highlight)' }}>
        Let's Build Something Together
      </h3>
      <p style={{ marginBottom: '2.5rem', fontSize: '1.05rem' }}>
        I'm currently looking for new opportunities in AI/ML engineering. 
        Whether you have a question or just want to say hi, my inbox is always open!
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <a 
          href={`mailto:${RESUME_DATA.email}`} 
          className="hero-link" 
          style={{ 
            justifyContent: 'center', 
            padding: '1.2rem', 
            fontSize: '1.1rem',
            background: 'var(--accent-gradient)',
            color: 'white',
            borderColor: 'transparent'
          }}
        >
          <Send size={20} /> Say Hello
        </a>
        
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          gap: '2rem', 
          marginTop: '1.5rem',
          opacity: 0.8
        }}>
          <a href={RESUME_DATA.links.github} target="_blank" rel="noreferrer" style={{ transition: 'color 0.3s ease' }} onMouseEnter={(e) => e.target.style.color = 'var(--accent-cyan)'} onMouseLeave={(e) => e.target.style.color = 'inherit'}>
            <GithubIcon size={24} />
          </a>
          <a href={RESUME_DATA.links.linkedin} target="_blank" rel="noreferrer" style={{ transition: 'color 0.3s ease' }} onMouseEnter={(e) => e.target.style.color = 'var(--accent-purple)'} onMouseLeave={(e) => e.target.style.color = 'inherit'}>
            <LinkedinIcon size={24} />
          </a>
        </div>
      </div>
    </motion.div>
  </motion.section>
);

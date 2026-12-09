
import { useState, type ReactNode, type FormEvent } from "react";
import { motion, type Variants } from "framer-motion";

import {
  ArrowDownRight,
  ArrowUpRight,
  AtSign,
  BriefcaseBusiness,
  Code2,
  Download,
  Globe2,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  MonitorSmartphone,
  Send,
  Sparkles,
  X,
} from "lucide-react";

import { experience, profile, projects, skills } from "./data";

// Animation variants
const reveal: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// Section title component
function SectionTitle({
  eyebrow,
  title,
  note,
}: {
  eyebrow: string;
  title: ReactNode;
  note?: string;
}) {
  return (
    <div className="section-heading">
      <span className="eyebrow">
        <span className="eyebrow-dot" />
        {eyebrow}
      </span>

      <div className="heading-row">
        <h2>{title}</h2>
        {note && <p>{note}</p>}
      </div>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);

  const nav = [
    ["About", "#about"],
    ["Work", "#work"],
    ["Skills", "#skills"],
    ["Experience", "#experience"],
    ["Contact", "#contact"],
  ];

  // Contact form submission
  const sendMessage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = new FormData(event.currentTarget);

    const name = String(form.get("name") || "");
    const email = String(form.get("email") || "");
    const message = String(form.get("message") || "");

    const subject = encodeURIComponent(
      `Portfolio enquiry from ${name}`
    );

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );

    window.location.href =
      `mailto:${profile.email}?subject=${subject}&body=${body}`;

    setSent(true);
  };

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      {/* Header */}
      <header className="topbar">
        <a
          className="brand"
          href="#home"
          aria-label="Meera Jasmine home"
        >
          <span className="brand-mark">MJ</span>
          <span>
            meera jasmine
            <span className="brand-period">.</span>
          </span>
        </a>

        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
          {nav.map(([label, href]) => (
            <a
              key={label}
              href={href}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>

        <a className="nav-cta" href="#contact">
          Let’s talk <ArrowUpRight size={15} />
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        {/* Hero Section */}
        <section className="hero section-wrap" id="home">
          <motion.div
            className="hero-copy"
            initial="hidden"
            animate="visible"
            variants={reveal}
          >
            <div className="availability">
              <span className="pulse-dot" />
              OPEN TO FREELANCE PROJECTS
            </div>

            <p className="hero-kicker">
              HELLO, I’M {profile.name.toUpperCase()}
            </p>

            <h1>
              Building digital
              <br />
              experiences that
              <br />
              <span className="gradient-text">
                make an impact.
              </span>
            </h1>

            <p className="hero-description">
              {profile.summary}
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                Explore my work <ArrowUpRight size={17} />
              </a>

              <a className="button button-quiet" href="#contact">
                Get in touch <ArrowDownRight size={17} />
              </a>

              <a
                className="resume-link"
                href="/resume.pdf"
                download
              >
                <Download size={15} /> Resume
              </a>
            </div>

            <div className="hero-meta">
              <span>
                <MapPin size={14} /> {profile.location}
              </span>

              <span className="meta-divider" />

              <span>
                <BriefcaseBusiness size={14} />
                {profile.experience} years experience
              </span>
            </div>
          </motion.div>

          {/* Hero Visual */}
          <motion.div
            className="hero-visual"
            initial={{
              opacity: 0,
              scale: 0.92,
              rotate: 2,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              rotate: 0,
            }}
            transition={{
              duration: 0.9,
              delay: 0.2,
            }}
          >
            <div className="visual-grid" />

            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />

            <div className="code-window">
              <div className="window-top">
                <div className="window-dots">
                  <i />
                  <i />
                  <i />
                </div>

                <span>developer.tsx</span>
                <span className="window-lock">●</span>
              </div>

              <div className="code-content">
                <div>
                  <span className="line-no">01</span>
                  <span className="code-purple">const</span>{" "}
                  <span className="code-blue">developer</span> = {"{"}
                </div>

                <div>
                  <span className="line-no">02</span>
                  &nbsp;&nbsp;name:{" "}
                  <span className="code-green">'Jasmine'</span>,
                </div>

                <div>
                  <span className="line-no">03</span>
                  &nbsp;&nbsp;role:{" "}
                  <span className="code-green">'Full Stack Dev'</span>,
                </div>

                <div>
                  <span className="line-no">04</span>
                  &nbsp;&nbsp;creative:{" "}
                  <span className="code-orange">true</span>,
                </div>

                <div>
                  <span className="line-no">05</span>
                  &nbsp;&nbsp;building: [
                </div>

                <div>
                  <span className="line-no">06</span>
                  &nbsp;&nbsp;&nbsp;&nbsp;
                  <span className="code-green">'Web apps'</span>,
                </div>

                <div>
                  <span className="line-no">07</span>
                  &nbsp;&nbsp;&nbsp;&nbsp;
                  <span className="code-green">'E-commerce'</span>,
                </div>

                <div>
                  <span className="line-no">08</span>
                  &nbsp;&nbsp;],
                </div>

                <div>
                  <span className="line-no">09</span>
                  {"}"};
                </div>

                <div className="code-cursor">
                  <span className="line-no">10</span>
                  <span />
                </div>
              </div>

              <div className="window-footer">
                <span>
                  <span className="footer-green">●</span>
                  All systems creative
                </span>
                <span>UTF-8</span>
              </div>
            </div>

            <div className="float-card float-card-top">
              <span className="float-icon">
                <Code2 size={17} />
              </span>

              <span>
                <b>Clean code</b>
                <small>Built with care</small>
              </span>
            </div>

            <div className="float-card float-card-bottom">
              <span className="float-icon float-icon-pink">
                <Sparkles size={17} />
              </span>

              <span>
                <b>Creative solutions</b>
                <small>Thoughtful by design</small>
              </span>
            </div>

            <div className="visual-caption">
              DESIGN-MINDED. DEVELOPMENT-DRIVEN.
            </div>
          </motion.div>

          <a className="scroll-cue" href="#about">
            <span /> SCROLL TO EXPLORE
          </a>
        </section>

        {/* Stats */}
        <section className="stats-strip">
          <div>
            <strong>03<span>+</span></strong>
            <small>Years in development</small>
          </div>

          <div>
            <strong>05</strong>
            <small>Projects contributed</small>
          </div>

          <div>
            <strong>04</strong>
            <small>Core platforms</small>
          </div>

          <div>
            <strong>01</strong>
            <small>Independent freelance build</small>
          </div>
        </section>

        {/* About Section */}
        <section
          className="section-wrap about-section"
          id="about"
        >
          <SectionTitle
            eyebrow="A LITTLE ABOUT ME"
            title={
              <>
                Developer by craft.
                <br />
                <span className="muted-title">
                  Curious by nature.
                </span>
              </>
            }
            note="A little context on the person behind the pixels."
          />

          <div className="about-grid">
            <div className="about-lead">
              <span className="quote-mark">“</span>

              <p>
                I love creating websites that are not just
                visually engaging, but also useful, intuitive
                and built to work smoothly.
              </p>

              <span className="signature">— Jasmine</span>
            </div>

            <div className="about-details">
              <p>
                I’m a Full Stack Web Developer with 3+ years
                of professional experience. I’ve worked across
                learning management systems, e-commerce platforms
                and WordPress websites, and recently completed
                an independent ReactJS freelance project.
              </p>

              <p>
                From backend logic to responsive interfaces,
                I enjoy learning new tools and finding practical
                ways to bring ideas to life.
              </p>

              <div className="about-tags">
                <span>
                  <Layers3 size={14} /> Full stack thinking
                </span>

                <span>
                  <MonitorSmartphone size={14} /> Responsive first
                </span>

                <span>
                  <Sparkles size={14} /> Always learning
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Work Section */}
        <section className="work-section" id="work">
          <div className="section-wrap">
            <SectionTitle
              eyebrow="SELECTED EXPERIENCE"
              title={
                <>
                  A few things I’ve{" "}
                  <span className="muted-title">
                    worked on.
                  </span>
                </>
              }
              note="A snapshot of professional contributions and an independently completed freelance project."
            />

            <div className="projects-grid">
              {projects.map((project, index) => (
                <motion.article
                  className={`project-card accent-${project.accent}`}
                  key={project.number}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{
                    once: true,
                    amount: 0.18,
                  }}
                  variants={reveal}
                  transition={{
                    delay: index * 0.06,
                  }}
                >
                  <div className="project-art">
                    <span className="project-number">
                      {project.number} / 05
                    </span>

                    <div className="art-orb art-orb-one" />
                    <div className="art-orb art-orb-two" />

                    <div className="art-symbol">
                      {index === 0 ? (
                        <Layers3 />
                      ) : index === 1 ? (
                        <Globe2 />
                      ) : index === 2 ? (
                        <BriefcaseBusiness />
                      ) : index === 3 ? (
                        <Sparkles />
                      ) : (
                        <Code2 />
                      )}
                    </div>

                    <span className="art-label">
                      {project.category}
                    </span>

                    <span className="art-grid-mark">✳</span>
                  </div>

                  <div className="project-content">
                    <div className="project-type">
                      {project.type}
                    </div>

                    <h3>{project.title}</h3>

                    <p>{project.description}</p>

                    <div className="tag-list">
                      {project.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>

            <p className="project-footnote">
              <span className="footnote-star">✳</span>
              Some projects were completed as part of my
              professional role. Details are shared at a high
              level; private client work is not presented as
              publicly accessible demos.
            </p>
          </div>
        </section>

        {/* Skills Section */}
        <section
          className="section-wrap skills-section"
          id="skills"
        >
          <SectionTitle
            eyebrow="MY TOOLKIT"
            title={
              <>
                Tools I use to{" "}
                <span className="muted-title">
                  make things work.
                </span>
              </>
            }
            note="A practical mix of technologies across the stack."
          />

          <div className="skills-layout">
            <div className="skills-intro">
              <div className="skill-icon">
                <Code2 size={25} />
              </div>

              <h3>
                From idea
                <br />
                to interface.
              </h3>

              <p>
                I work across frontend, backend and CMS platforms
                to build and maintain web experiences.
              </p>
            </div>

            <div className="skills-cloud">
              {skills.map((skill, i) => (
                <motion.div
                  className="skill-chip"
                  key={skill.name}
                  initial={{
                    opacity: 0,
                    y: 12,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    delay: i * 0.035,
                  }}
                >
                  <span className="chip-dot" />
                  {skill.name}
                  <small>{skill.group}</small>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section
          className="experience-section"
          id="experience"
        >
          <div className="section-wrap">
            <SectionTitle
              eyebrow="THE JOURNEY"
              title={
                <>
                  Experience that{" "}
                  <span className="muted-title">
                    keeps growing.
                  </span>
                </>
              }
            />

            <div className="timeline">
              {experience.map((item, i) => (
                <motion.div
                  className="timeline-item"
                  key={item.role}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{
                    once: true,
                  }}
                  variants={reveal}
                >
                  <div className="timeline-marker">
                    {i === 0 ? "01" : "02"}
                  </div>

                  <div className="timeline-period">
                    {item.period}
                  </div>

                  <div className="timeline-main">
                    <h3>{item.role}</h3>
                    <span>{item.company}</span>
                    <p>{item.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section
          className="contact-section section-wrap"
          id="contact"
        >
          <div className="contact-panel">
            <div className="contact-glow" />

            <div className="contact-copy">
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                HAVE A PROJECT IN MIND?
              </span>

              <h2>
                Let’s make
                <br />
                <span className="gradient-text">
                  something great.
                </span>
              </h2>

              <p>
                Have an idea, a project or an opportunity?
                I’d love to hear what you’re working on.
              </p>

              <a
                className="email-link"
                href={`mailto:${profile.email}`}
              >
                <Mail size={17} />
                {profile.email}
                <ArrowUpRight size={15} />
              </a>

              <div className="social-links">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={17} />
                </a>

                <a
                  href={`https://wa.me/${profile.phone.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp"
                >
                  <MessageCircle size={17} />
                </a>

                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Email"
                >
                  <AtSign size={17} />
                </a>
              </div>
            </div>

            <form
              className="contact-form"
              onSubmit={sendMessage}
            >
              <label>
                Your name
                <input
                  name="name"
                  placeholder="How should I call you?"
                  required
                />
              </label>

              <label>
                Email address
                <input
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                />
              </label>

              <label>
                Tell me about your project
                <textarea
                  name="message"
                  rows={4}
                  placeholder="A little about what you have in mind..."
                  required
                />
              </label>

              <button
                className="button button-primary submit-button"
                type="submit"
              >
                {sent ? "Open your email app" : "Send an enquiry"}
                <Send size={16} />
              </button>

              <span className="form-note">
                {sent
                  ? "Your email app should open with your message ready."
                  : "This form opens your email app — no details are stored on this site."}
              </span>
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer section-wrap">
        <a className="brand" href="#home">
          <span className="brand-mark">MJ</span>
          <span>
            meera jasmine
            <span className="brand-period">.</span>
          </span>
        </a>

        <span>
          Designed & built with care · {new Date().getFullYear()}
        </span>

        <a href="#home" className="back-top">
          Back to top ↑
        </a>
      </footer>
    </div>
  );
}

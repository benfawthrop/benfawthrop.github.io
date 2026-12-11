import React, { useRef, useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import Hero from './Hero';
import Taskbar from './Taskbar';
import Window from './Window';
import PixelIcon from './PixelIcon';
import { profile, about, education, skills, experience, openSource, projects } from '../data';
import './App.css';

const Entry = ({ item }) => (
    <article className="entry">
        <header className="entry-header">
            <h3>{item.role}</h3>
            {item.date && <span className="entry-date">{item.date}</span>}
            {item.link && (
                <a className="entry-date" href={item.link} target="_blank" rel="noopener noreferrer">
                    {item.linkLabel}
                </a>
            )}
        </header>
        <div className="entry-org">{item.org}</div>
        <ul className="square-list">
            {item.points.map((p, i) => <li key={i}>{p}</li>)}
        </ul>
        <div className="chips">
            {item.tech.map((t) => <span key={t} className="chip">{t}</span>)}
        </div>
    </article>
);

function App() {
    const form = useRef();
    const [dialog, setDialog] = useState(null);
    const [sending, setSending] = useState(false);
    const [activeSection, setActiveSection] = useState(null);
    const [activeProject, setActiveProject] = useState(null);
    const [selected, setSelected] = useState(null);
    const [skillTab, setSkillTab] = useState(Object.keys(skills)[0]);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSending(true);
        emailjs.init(process.env.REACT_APP_EMAILJS_USER_ID);
        emailjs.sendForm(
            process.env.REACT_APP_EMAILJS_SERVICE_ID,
            process.env.REACT_APP_EMAILJS_TEMPLATE_ID,
            form.current
        )
            .then(() => {
                form.current.reset();
                setDialog({ title: 'Message Sent', text: "Thanks for reaching out! I'll get back to you soon." });
            }, () => {
                setDialog({ title: 'Error', text: `The message couldn't be sent. Please email me directly at ${profile.email}.`, error: true });
            })
            .finally(() => setSending(false));
    };

    // Highlight the window nearest the top of the viewport
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY < window.innerHeight * 0.5) {
                setActiveSection(null);
                return;
            }
            let current = null;
            document.querySelectorAll('main section[id]').forEach((s) => {
                if (s.getBoundingClientRect().top < window.innerHeight * 0.4) current = s.id;
            });
            setActiveSection(current);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Keep the page behind an open dialog from scrolling
    const modalOpen = Boolean(activeProject || dialog);
    useEffect(() => {
        if (!modalOpen) return;
        const prev = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => { document.body.style.overflow = prev; };
    }, [modalOpen]);

    // Escape closes any open dialog
    useEffect(() => {
        const onKey = (e) => {
            if (e.key !== 'Escape') return;
            setActiveProject(null);
            setDialog(null);
        };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, []);

    return (
        <div className="app">
            <div className="wallpaper" aria-hidden="true" />

            <Hero />

            <main className="content">
                <Window id="about" title="About Me" icon="user" active={activeSection === 'about'}>
                    <div className="about-grid">
                        <div className="about-text">
                            {about.map((p, i) => <p key={i}>{p}</p>)}

                            <fieldset className="group-box">
                                <legend>Education</legend>
                                <div className="edu-head">
                                    <strong>{education.school}</strong>
                                    <span>{education.date}</span>
                                </div>
                                <div className="edu-degree">{education.degree}</div>
                                <div className="edu-degree">{education.minor} · {education.location}</div>
                                <div className="chips">
                                    {education.coursework.map((c) => <span key={c} className="chip">{c}</span>)}
                                </div>
                            </fieldset>
                        </div>

                        <div className="about-side">
                            <div className="photo-frame">
                                <img
                                    src={process.env.PUBLIC_URL + '/images/profile.jpg'}
                                    alt="Ben Fawthrop"
                                    className="profile-photo"
                                    width="600"
                                    height="600"
                                />
                            </div>

                            <div className="tabs">
                                <div className="tab-list" role="tablist" aria-label="Technical skills">
                                    {Object.keys(skills).map((k) => (
                                        <button
                                            key={k}
                                            role="tab"
                                            aria-selected={skillTab === k}
                                            className={skillTab === k ? 'tab active' : 'tab'}
                                            onClick={() => setSkillTab(k)}
                                        >
                                            {k}
                                        </button>
                                    ))}
                                </div>
                                <div className="tab-panel" role="tabpanel">
                                    <ul className="skill-list">
                                        {skills[skillTab].map((s) => <li key={s}>{s}</li>)}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </Window>

                <Window id="experience" title="Experience" icon="briefcase" active={activeSection === 'experience'}>
                    <fieldset className="group-box">
                        <legend>Work</legend>
                        {experience.map((e) => <Entry key={e.role} item={e} />)}
                    </fieldset>
                    <fieldset className="group-box">
                        <legend>Open Source · RCOS (Rensselaer Center for Open Source)</legend>
                        {openSource.map((e) => <Entry key={e.role} item={e} />)}
                    </fieldset>
                </Window>

                <Window
                    id="projects"
                    title="Projects"
                    icon="folder"
                    active={activeSection === 'projects'}
                    statusBar={[`${projects.length} object(s)`, selected !== null ? projects[selected].subtitle : 'Click an icon to open it']}
                >
                    <div className="address-bar">
                        <span>Address</span>
                        <div className="address-field">C:\Users\Ben\Projects</div>
                    </div>
                    <div className="explorer">
                        {projects.map((project, index) => (
                            <button
                                key={project.title}
                                className={`file-icon ${selected === index ? 'selected' : ''}`}
                                onClick={() => {
                                    setSelected(index);
                                    setActiveProject(project);
                                }}
                                onFocus={() => setSelected(index)}
                            >
                                <PixelIcon name={project.icon} size={48} />
                                <span className="file-name">{project.title}</span>
                            </button>
                        ))}
                    </div>
                </Window>

                <Window id="contact" title="Contact" icon="mail" active={activeSection === 'contact'}>
                    <div className="contact-grid">
                        <form ref={form} className="contact-form" onSubmit={handleSubmit}>
                            <label htmlFor="name">Name:</label>
                            <input className="field" type="text" id="name" name="from_name" required />
                            <label htmlFor="email">Email:</label>
                            <input className="field" type="email" id="email" name="from_email" required />
                            <label htmlFor="message">Message:</label>
                            <textarea className="field" id="message" name="message" rows="5" required />
                            <div className="form-buttons">
                                <button type="submit" className="btn btn-default" disabled={sending}>
                                    {sending ? 'Sending...' : 'Send'}
                                </button>
                                <button type="reset" className="btn">Clear</button>
                            </div>
                        </form>

                        <fieldset className="group-box contact-info">
                            <legend>Direct Contact</legend>
                            <ul className="contact-list">
                                <li>
                                    <PixelIcon name="mail" size={24} />
                                    <a href={`mailto:${profile.email}`}>{profile.email}</a>
                                </li>
                                <li>
                                    <PixelIcon name="computer" size={24} />
                                    <a href={profile.phoneHref}>{profile.phone}</a>
                                </li>
                                <li>
                                    <FaGithub className="contact-brand" />
                                    <a href={profile.github} target="_blank" rel="noopener noreferrer">github.com/benfawthrop</a>
                                </li>
                                <li>
                                    <FaLinkedin className="contact-brand" />
                                    <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                                </li>
                                <li>
                                    <PixelIcon name="document" size={24} />
                                    <a href={process.env.PUBLIC_URL + profile.resume} target="_blank" rel="noopener noreferrer">Resume.pdf</a>
                                </li>
                            </ul>
                        </fieldset>
                    </div>
                </Window>
            </main>

            {activeProject && (
                <div className="modal-overlay" onClick={() => setActiveProject(null)}>
                    <Window
                        title={`${activeProject.title}: ${activeProject.subtitle}`}
                        icon={activeProject.icon}
                        className="modal-window"
                        onClose={() => setActiveProject(null)}
                        onClick={(e) => e.stopPropagation()}
                        role="dialog"
                        aria-modal="true"
                        aria-label={activeProject.title}
                    >
                        <div className="modal-scroll">
                            <div className="entry-org">{activeProject.org}</div>
                            {activeProject.content.map((block, i) => {
                                if (block.type === 'text') return <p key={i}>{block.value}</p>;
                                if (block.type === 'list') {
                                    return (
                                        <ul key={i} className="square-list">
                                            {block.items.map((item, j) => <li key={j}>{item}</li>)}
                                        </ul>
                                    );
                                }
                                return null;
                            })}
                            <div className="chips">
                                {activeProject.tech.map((t) => <span key={t} className="chip">{t}</span>)}
                            </div>
                        </div>
                        <div className="dialog-buttons">
                            {activeProject.links.map((l, i) => (
                                <a
                                    key={l.href}
                                    className={`btn ${i === 0 ? 'btn-default' : ''}`}
                                    href={l.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {l.label}
                                </a>
                            ))}
                            <button className="btn" onClick={() => setActiveProject(null)}>Close</button>
                        </div>
                    </Window>
                </div>
            )}

            {dialog && (
                <div className="modal-overlay" onClick={() => setDialog(null)}>
                    <Window
                        title={dialog.title}
                        icon={dialog.error ? 'document' : 'mail'}
                        className="alert-window"
                        onClose={() => setDialog(null)}
                        onClick={(e) => e.stopPropagation()}
                        role="alertdialog"
                        aria-modal="true"
                        aria-label={dialog.title}
                    >
                        <p className="alert-text">{dialog.text}</p>
                        <div className="dialog-buttons centered">
                            <button className="btn btn-default" onClick={() => setDialog(null)} autoFocus>OK</button>
                        </div>
                    </Window>
                </div>
            )}

            <Taskbar activeSection={activeSection} />
        </div>
    );
}

export default App;

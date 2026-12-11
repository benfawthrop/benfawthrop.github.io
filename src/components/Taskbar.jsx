import React, { useEffect, useRef, useState } from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import PixelIcon from './PixelIcon';
import { profile } from '../data';

export const SECTIONS = [
    { id: 'about', label: 'About Me', icon: 'user' },
    { id: 'experience', label: 'Experience', icon: 'briefcase' },
    { id: 'projects', label: 'Projects', icon: 'folder' },
    { id: 'contact', label: 'Contact', icon: 'mail' },
];

export const scrollToSection = (id) => {
    if (!id) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const formatTime = (d) => d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

const Taskbar = ({ activeSection }) => {
    const [open, setOpen] = useState(false);
    const [time, setTime] = useState(() => formatTime(new Date()));
    const menuRef = useRef(null);

    useEffect(() => {
        const t = setInterval(() => setTime(formatTime(new Date())), 15000);
        return () => clearInterval(t);
    }, []);

    useEffect(() => {
        if (!open) return;
        const onDown = (e) => {
            if (menuRef.current && !menuRef.current.contains(e.target)) setOpen(false);
        };
        const onKey = (e) => e.key === 'Escape' && setOpen(false);
        document.addEventListener('mousedown', onDown);
        document.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('mousedown', onDown);
            document.removeEventListener('keydown', onKey);
        };
    }, [open]);

    const go = (id) => {
        setOpen(false);
        scrollToSection(id);
    };

    return (
        <div className="taskbar" ref={menuRef}>
            {open && (
                <div className="start-menu" role="menu">
                    <div className="start-menu-banner" aria-hidden="true">
                        <span><b>Ben</b>Fawthrop</span>
                    </div>
                    <div className="start-menu-items">
                        <button role="menuitem" onClick={() => go(null)}>
                            <PixelIcon name="computer" size={28} /> Home
                        </button>
                        {SECTIONS.map((s) => (
                            <button role="menuitem" key={s.id} onClick={() => go(s.id)}>
                                <PixelIcon name={s.icon} size={28} /> {s.label}
                            </button>
                        ))}
                        <div className="menu-divider" role="separator" />
                        <a role="menuitem" href={process.env.PUBLIC_URL + profile.resume} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
                            <PixelIcon name="document" size={28} /> Resume.pdf
                        </a>
                        <a role="menuitem" href={profile.github} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
                            <FaGithub className="menu-brand-icon" /> GitHub
                        </a>
                        <a role="menuitem" href={profile.linkedin} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
                            <FaLinkedin className="menu-brand-icon" /> LinkedIn
                        </a>
                    </div>
                </div>
            )}

            <button
                className={`start-button ${open ? 'pressed' : ''}`}
                aria-haspopup="menu"
                aria-expanded={open}
                onClick={() => setOpen(!open)}
            >
                <PixelIcon name="computer" size={20} />
                <span>Start</span>
            </button>

            <div className="taskbar-divider" aria-hidden="true" />

            <nav className="taskbar-tasks" aria-label="Sections">
                {SECTIONS.map((s) => (
                    <button
                        key={s.id}
                        className={`task-button ${activeSection === s.id ? 'pressed' : ''}`}
                        aria-current={activeSection === s.id ? 'true' : undefined}
                        onClick={() => go(s.id)}
                    >
                        <PixelIcon name={s.icon} size={18} />
                        <span>{s.label}</span>
                    </button>
                ))}
            </nav>

            <div className="tray">
                <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                    <FaGithub />
                </a>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                    <FaLinkedin />
                </a>
                <span className="clock">{time}</span>
            </div>
        </div>
    );
};

export default Taskbar;

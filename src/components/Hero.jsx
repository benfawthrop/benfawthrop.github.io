import React from 'react';
import Window from './Window';
import PixelIcon from './PixelIcon';
import { SECTIONS, scrollToSection } from './Taskbar';
import { profile } from '../data';
import './App.css';

const Hero = () => {
    return (
        <div className="hero">
            <ul className="desktop-icons" aria-label="Shortcuts">
                {SECTIONS.map((s) => (
                    <li key={s.id}>
                        <button className="desktop-icon" onClick={() => scrollToSection(s.id)}>
                            <PixelIcon name={s.icon} size={40} />
                            <span>{s.label}</span>
                        </button>
                    </li>
                ))}
                <li>
                    <a className="desktop-icon" href={process.env.PUBLIC_URL + profile.resume} target="_blank" rel="noopener noreferrer">
                        <PixelIcon name="document" size={40} />
                        <span>Resume.pdf</span>
                    </a>
                </li>
            </ul>

            <Window title="C:\PORTFOLIO.EXE" icon="computer" className="hero-window">
                <div className="terminal">
                    <p className="boot-line" style={{ '--i': 0 }}>C:\&gt; portfolio.exe --user ben</p>
                    <p className="boot-line" style={{ '--i': 1 }}>Loading profile.............. OK</p>
                    <p className="boot-line" style={{ '--i': 2 }}>Mounting projects........... OK</p>
                    <p className="boot-line" style={{ '--i': 3 }}>Status: OPEN TO WORK</p>
                    <h1 className="hero-name boot-line" style={{ '--i': 4 }}>{profile.name}</h1>
                    <p className="hero-tagline boot-line" style={{ '--i': 5 }}>{profile.tagline}</p>
                </div>
                <div className="hero-actions boot-line" style={{ '--i': 6 }}>
                    <button className="btn btn-default" onClick={() => scrollToSection('projects')}>Projects</button>
                    <a className="btn" href={process.env.PUBLIC_URL + profile.resume} target="_blank" rel="noopener noreferrer">Resume</a>
                    <button className="btn" onClick={() => scrollToSection('contact')}>Contact</button>
                </div>
            </Window>
        </div>
    );
};

export default Hero;

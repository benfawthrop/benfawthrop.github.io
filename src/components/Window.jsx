import React, { useState } from 'react';
import PixelIcon from './PixelIcon';

// A Win95-style window. Sections use the minimize button to collapse their body;
// dialogs pass onClose to get a working close button.
const Window = ({ id, title, icon, active = true, onClose, statusBar, className = '', children, ...rest }) => {
    const [minimized, setMinimized] = useState(false);
    const Tag = id ? 'section' : 'div';

    return (
        <Tag id={id} className={`window ${className} ${minimized ? 'minimized' : ''}`} {...rest}>
            <div className={`title-bar ${active ? '' : 'inactive'}`}>
                <div className="title-bar-text">
                    {icon && <PixelIcon name={icon} size={18} />}
                    {id ? <h2>{title}</h2> : <span>{title}</span>}
                </div>
                <div className="title-bar-controls">
                    {!onClose && (
                        <button
                            type="button"
                            aria-label={minimized ? `Restore ${title}` : `Minimize ${title}`}
                            aria-expanded={!minimized}
                            onClick={() => setMinimized(!minimized)}
                        >
                            <span className={minimized ? 'glyph-restore' : 'glyph-min'} aria-hidden="true" />
                        </button>
                    )}
                    {!onClose && (
                        <button type="button" aria-hidden="true" tabIndex={-1} disabled>
                            <span className="glyph-max" />
                        </button>
                    )}
                    <button
                        type="button"
                        aria-label={`Close ${title}`}
                        onClick={onClose}
                        disabled={!onClose}
                        aria-hidden={!onClose}
                        tabIndex={onClose ? 0 : -1}
                        className="close-control"
                    >
                        <span className="glyph-close" aria-hidden="true">×</span>
                    </button>
                </div>
            </div>
            {!minimized && <div className="window-body">{children}</div>}
            {!minimized && statusBar && (
                <div className="status-bar">
                    {[].concat(statusBar).map((s, i) => (
                        <div key={i} className="status-field">{s}</div>
                    ))}
                </div>
            )}
        </Tag>
    );
};

export default Window;

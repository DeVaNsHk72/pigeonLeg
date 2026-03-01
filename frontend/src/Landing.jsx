import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, FileText, Lock, Clock } from 'lucide-react';

const Landing = () => {
    const [padName, setPadName] = useState('');
    const navigate = useNavigate();

    const handleCreate = (e) => {
        e.preventDefault();
        if (padName.trim()) {
            navigate(`/${padName.trim()}`);
        } else {
            const randomWord = Math.random().toString(36).substring(7);
            navigate(`/${randomWord}`);
        }
    };

    return (
        <div className="landing-container">
            <div className="landing-content">
                <div className="hero-section">
                    <div className="logo">
                        <Sparkles size={32} className="logo-icon" />
                        <h1>NologinPad</h1>
                    </div>
                    <p className="subtitle">The fastest way to share text, code, and files instantly.</p>
                </div>

                <div className="action-box">
                    <form onSubmit={handleCreate} className="create-form">
                        <span className="prefix">nologinpad.com/</span>
                        <input
                            type="text"
                            placeholder="your-secret-pad"
                            value={padName}
                            onChange={(e) => setPadName(e.target.value)}
                            className="pad-input"
                            autoFocus
                        />
                        <button type="submit" className="create-btn">Create</button>
                    </form>
                    <p className="hint">Or simply type any path in the URL bar.</p>
                </div>

                <div className="features-grid">
                    <div className="feature-card">
                        <FileText size={24} className="feature-icon" />
                        <h3>Real-time Collab</h3>
                        <p>Type simultaneously with your team via raw websockets.</p>
                    </div>
                    <div className="feature-card">
                        <Lock size={24} className="feature-icon" />
                        <h3>Secure Locks</h3>
                        <p>Password protect your pads to keep unauthorized users out.</p>
                    </div>
                    <div className="feature-card">
                        <Clock size={24} className="feature-icon" />
                        <h3>Auto-Destruct</h3>
                        <p>Set a timer and let the document delete itself when the time comes.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Landing;

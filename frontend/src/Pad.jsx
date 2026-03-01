import React, { useEffect, useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import io from 'socket.io-client';
import axios from 'axios';
import { Lock, FileText, Settings, Share2, ShieldAlert } from 'lucide-react';

const SOCKET_SERVER_URL = 'http://localhost:5001';

const Pad = () => {
    const { padId } = useParams();
    const [content, setContent] = useState('');
    const [isLocked, setIsLocked] = useState(false);
    const [loading, setLoading] = useState(true);
    const socketRef = useRef(null);

    useEffect(() => {
        // Determine the socket server URL
        socketRef.current = io(SOCKET_SERVER_URL);

        const fetchPad = async () => {
            try {
                const response = await axios.get(`http://localhost:5001/api/pad/${padId}`);
                if (response.data.isLocked) {
                    setIsLocked(true);
                } else {
                    setContent(response.data.content);
                }
                setLoading(false);
            } catch (err) {
                console.error('Error fetching pad:', err);
                setLoading(false);
            }
        };

        fetchPad();

        socketRef.current.emit('join-pad', padId);

        // Listening for remote changes
        socketRef.current.on('pad-updated', (newContent) => {
            setContent(newContent);
        });

        return () => {
            socketRef.current.disconnect();
        };
    }, [padId]);

    const handleTextChange = (e) => {
        const text = e.target.value;
        setContent(text);
        // Emit changes real-time
        socketRef.current.emit('edit-pad', { path: padId, content: text });
    };

    if (loading) {
        return <div className="loading-screen">
            <div className="spinner"></div>
            <p>Loading your space...</p>
        </div>;
    }

    if (isLocked) {
        return (
            <div className="locked-screen">
                <ShieldAlert size={48} className="lock-icon" />
                <h2>This pad is protected.</h2>
                <form className="password-form">
                    <input type="password" placeholder="Enter password..." autoFocus className="pad-input" />
                    <button type="submit" className="create-btn">Unlock</button>
                </form>
            </div>
        );
    }

    return (
        <div className="pad-container">
            <header className="pad-header">
                <div className="pad-title">
                    <FileText size={20} className="icon-subtle" />
                    <span className="path-text">/{padId}</span>
                </div>
                <div className="pad-tools">
                    <button className="tool-btn" title="Settings"><Settings size={18} /></button>
                    <button className="tool-btn" title="Lock Pad"><Lock size={18} /></button>
                    <button className="tool-btn" title="Share"><Share2 size={18} /></button>
                </div>
            </header>

            <main className="pad-editor-wrapper">
                <textarea
                    className="pad-textarea"
                    value={content}
                    onChange={handleTextChange}
                    placeholder="Start typing... everything is synced real-time anonymously."
                    autoFocus
                    spellCheck="false"
                ></textarea>
            </main>
        </div>
    );
};

export default Pad;

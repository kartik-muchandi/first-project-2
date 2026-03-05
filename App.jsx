import React, { useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Send, Sparkles, Loader2 } from 'lucide-react';
import './App.css';

const Flower = ({ x, y, size = 1, delay = 0 }) => (
    <motion.div
        className="flower"
        style={{ left: x, top: y, scale: size }}
        animate={{
            y: [y, y - 100, y],
            rotate: [0, 360],
        }}
        transition={{
            duration: 15 + Math.random() * 10,
            repeat: Infinity,
            ease: "linear",
            delay: delay
        }}
    >
        <div className="center" />
        {[...Array(6)].map((_, i) => (
            <div
                key={i}
                className="petal"
                style={{ transform: `rotate(${i * 60}deg) translateY(-25px)` }}
            />
        ))}
    </motion.div>
);

function App() {
    const [name, setName] = useState('');
    const [greeting, setGreeting] = useState('');
    const [dbStatus, setDbStatus] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleGreet = async (e) => {
        e.preventDefault();
        if (!name.trim()) return;

        setIsLoading(true);
        setError('');
        setGreeting('');
        setDbStatus('');

        try {
            const response = await axios.post('http://localhost:5000/api/greet', { name });
            setGreeting(response.data.message);
            setDbStatus(response.data.dbStatus);
        } catch (err) {
            console.error(err);
            setError('Could not reach the server. Make sure the backend is running.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="app-container">
            <div className="flower-bg">
                <Flower x="10%" y="20%" size={0.8} />
                <Flower x="85%" y="15%" size={1.2} delay={2} />
                <Flower x="70%" y="80%" size={0.9} delay={4} />
                <Flower x="15%" y="75%" size={1.1} delay={1} />
                <Flower x="50%" y="10%" size={0.7} delay={3} />
                <Flower x="40%" y="90%" size={0.6} delay={5} />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="card"
            >
                <motion.div
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                >
                    <h1>Greeting App</h1>
                </motion.div>

                <form onSubmit={handleGreet}>
                    <div className="input-group">
                        <User className="input-icon" size={20} />
                        <input
                            type="text"
                            placeholder="Enter your beautiful name..."
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            disabled={isLoading}
                        />
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        disabled={isLoading || !name.trim()}
                    >
                        {isLoading ? (
                            <Loader2 className="animate-spin" size={20} />
                        ) : (
                            <>
                                <Send size={18} />
                                <span>Get Greeted</span>
                            </>
                        )}
                    </motion.button>
                </form>

                <AnimatePresence mode="wait">
                    {greeting && (
                        <motion.div
                            key="greeting"
                            initial={{ opacity: 0, scale: 0.5, rotate: -5 }}
                            animate={{ opacity: 1, scale: 1, rotate: 0 }}
                            exit={{ opacity: 0, scale: 0.5, rotate: 5 }}
                            transition={{ type: 'spring', damping: 10, stiffness: 100 }}
                            className="greeting-message"
                        >
                            <div className="confetti-container">
                                {[...Array(12)].map((_, i) => (
                                    <motion.div
                                        key={i}
                                        className="confetti"
                                        initial={{ x: "50%", y: "50%", opacity: 1 }}
                                        animate={{
                                            x: `${Math.random() * 100}%`,
                                            y: `${Math.random() * 100}%`,
                                            opacity: 0,
                                            scale: [1, 1.5, 0]
                                        }}
                                        transition={{ duration: 2, repeat: Infinity, delay: Math.random() }}
                                        style={{ backgroundColor: `hsl(${Math.random() * 360}, 70%, 60%)` }}
                                    />
                                ))}
                            </div>
                            <p className="greeting-text">
                                <Sparkles className="sparkle sparkle-slow" size={28} />
                                {greeting}
                                <Sparkles className="sparkle sparkle-slow" size={28} />
                            </p>
                            {dbStatus && (
                                <p className="db-status">
                                    {dbStatus === 'connected' ? '✅ Stored in MongoDB Atlas' : '📂 Stored in Local Database (DNS error)'}
                                </p>
                            )}
                        </motion.div>
                    )}

                    {error && (
                        <motion.p
                            key="error"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="error-message"
                        >
                            {error}
                        </motion.p>
                    )}
                </AnimatePresence>
            </motion.div>

            {/* Decorative background elements */}
            <div className="bg-decoration decoration-1"></div>
            <div className="bg-decoration decoration-2"></div>
        </div>
    );
}

export default App;

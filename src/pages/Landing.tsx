import { motion } from 'framer-motion';
import {
    Download, Mic, Brain, Shield,
    Moon, Sun, ChevronRight, Github, Book
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const Landing = ({ theme, toggleTheme }: { theme: 'light' | 'dark', toggleTheme: () => void }) => {
    // Colors - Black/White theme
    const textSubtle = theme === 'dark' ? 'text-gray-400' : 'text-gray-600';
    const cardBg = theme === 'dark' ? 'bg-[#111] border-white/10' : 'bg-white border-black/10';
    const accentGradient = "from-white to-gray-300";
    const accentText = "text-white";

    return (
        <>
            {/* --- Navbar --- */}
            <nav className={`fixed top-0 w-full z-50 backdrop-blur-xl border-b ${theme === 'dark' ? 'bg-black/80 border-white/5' : 'bg-white/80 border-black/5'}`}>
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        {/* New Icon */}
                        <img src="/netnote-icon.png" alt="NetNote Logo" className="w-10 h-10 object-contain" />
                        <span className="font-bold text-xl tracking-tight hidden sm:block"><span className="font-light">Net</span>Note</span>
                    </div>

                    <div className="flex items-center gap-4 sm:gap-6">
                        <div className="hidden md:flex gap-6 text-sm font-medium opacity-80">
                            <a href="#features" className="hover:opacity-100 transition-opacity">Funzionalità</a>
                            <Link to="/docs" className="hover:opacity-100 transition-opacity flex items-center gap-1">
                                <Book className="w-4 h-4" /> Guida
                            </Link>
                        </div>

                        <button onClick={toggleTheme} className={`p-2 rounded-full transition-colors ${theme === 'dark' ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}>
                            {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                        </button>

                        <a href="https://github.com/inferis995/netnote" target="_blank" rel="noopener noreferrer" className={`p-2 rounded-full transition-colors ${theme === 'dark' ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}>
                            <Github className="w-5 h-5" />
                        </a>

                        <Link to="/download" className="bg-white text-black px-5 py-2 rounded-full font-bold text-sm hover:bg-gray-200 transition-transform hover:scale-105 shadow-lg">
                            Scarica
                        </Link>
                    </div>
                </div>
            </nav>

            {/* --- Hero Section --- */}
            <section className="relative pt-40 pb-32 px-6 flex flex-col items-center text-center z-10">

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-current opacity-60 text-xs font-mono mb-8 uppercase tracking-widest"
                >
                    <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                    v1.0.0 Live
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="text-6xl md:text-8xl font-bold tracking-tighter leading-none mb-8 max-w-5xl mx-auto"
                >
                    Meetings. <br />
                    <span className={`text-transparent bg-clip-text bg-gradient-to-r ${accentGradient}`}>Memorizzati.</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4, duration: 1 }}
                    className={`text-xl md:text-2xl ${textSubtle} max-w-3xl mx-auto mb-12`}
                >
                    L'unica app che registra e riassume i tuoi meeting senza inviare audio al cloud.
                    <br className="hidden md:block" />
                    <span className="font-semibold text-current opacity-100">Privacy Totale. Potenza Infinita.</span>
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="flex flex-col sm:flex-row gap-4"
                >
                    <Link
                        to="/download"
                        className="group flex items-center justify-center gap-3 bg-white text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-200 transition-all hover:scale-105 shadow-xl"
                        style={theme === 'light' ? { background: '#000', color: '#fff' } : {}}
                    >
                        <Download className="w-5 h-5" />
                        Scarica App
                    </Link>
                    <Link to="/docs" className={`flex items-center justify-center gap-2 px-8 py-4 rounded-full font-medium border ${theme === 'dark' ? 'border-white/20 hover:bg-white/10' : 'border-black/20 hover:bg-black/5'} transition-all`}>
                        Leggi la Guida
                    </Link>
                </motion.div>
            </section>

            {/* --- App Showcase (Screenshots) --- */}
            <section className="px-6 pb-32 relative z-10">
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        className={`rounded-2xl p-2 border ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/10'} backdrop-blur-3xl shadow-2xl`}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="rounded-xl overflow-hidden shadow-2xl relative aspect-[16/10] bg-black">
                            {/* Fake Window Controls */}
                            <div className="absolute top-0 w-full h-10 bg-[#0a0a0a] flex items-center px-4 gap-2 z-20 border-b border-white/5">
                                <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                                <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                                <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
                                <div className="ml-4 text-xs font-mono text-gray-500">NetNote</div>
                            </div>
                            <img
                                src="/screenshot_main.png"
                                alt="NetNote Application Interface"
                                className="w-full h-full object-contain pt-10 bg-[#0a0a0a]"
                            />
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* --- Features Grid --- */}
            <section id="features" className={`py-32 px-6 ${theme === 'dark' ? 'bg-[#0a0a0a]' : 'bg-gray-50'} z-10 relative`}>
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: Mic,
                                title: "In Loco & Remoto",
                                desc: "Gestione intelligente dei dispositivi audio. Registra solo il tavolo riunioni o includi Zoom/Meet con un click."
                            },
                            {
                                icon: Brain,
                                title: "Ollama Integration",
                                desc: "Usa Gemma 3, Mistral o Llama 3 direttamente sul tuo PC. Zero costi API, zero dati condivisi."
                            },
                            {
                                icon: Shield,
                                title: "Database Crittografato",
                                desc: "Le tue note sono salvate in locale su SQLite. I file audio rimangono sul tuo disco. Nessun cloud misterioso."
                            }
                        ].map((feature, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className={`p-10 rounded-2xl border ${cardBg} transition-colors group hover:border-white/30`}
                            >
                                <div className={`w-14 h-14 rounded-full bg-white/10 flex items-center justify-center ${accentText} mb-6 group-hover:scale-110 transition-transform`}>
                                    <feature.icon className="w-7 h-7" />
                                </div>
                                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                                <p className={`${textSubtle} leading-relaxed`}>{feature.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* --- Footer --- */}
            <footer className="py-20 px-6 text-center z-10 relative border-t border-white/5">
                <div className="max-w-2xl mx-auto flex flex-col items-center">
                    <h2 className="text-4xl font-bold mb-8">Non fidarti della tua memoria.</h2>
                    <p className={`mb-8 ${textSubtle}`}>Fidati di NetNote.</p>
                    <Link
                        to="/download"
                        className={`inline-flex items-center gap-2 ${accentText} font-bold text-xl hover:underline mb-12`}
                    >
                        Scarica l'ultima versione <ChevronRight />
                    </Link>

                    <div className="flex flex-col md:flex-row items-center justify-between w-full text-sm opacity-60">
                        <p>&copy; 2026 NetNote.</p>
                        <p className="flex items-center gap-2 mt-4 md:mt-0">
                            Created by <span className="text-current font-bold opacity-100">Giovanni Addeo</span>
                        </p>
                    </div>
                </div>
            </footer>
        </>
    );
};

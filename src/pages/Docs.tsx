import { motion } from 'framer-motion';
import { ArrowLeft, Cpu, Globe, Mic, AlertTriangle, Settings, Download } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Docs = ({ theme }: { theme: 'light' | 'dark' }) => {
    const textSubtle = theme === 'dark' ? 'text-gray-400' : 'text-gray-600';
    const cardBg = theme === 'dark' ? 'bg-[#111] border-white/10' : 'bg-white border-black/10';
    const headingColor = theme === 'dark' ? 'text-white' : 'text-black';

    return (
        <div className={`min-h-screen pt-24 pb-20 px-6 max-w-4xl mx-auto font-sans ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>

            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-12"
            >
                <Link to="/" className="inline-flex items-center gap-2 text-white hover:text-gray-300 font-medium mb-6 transition-colors">
                    <ArrowLeft className="w-4 h-4" /> Torna alla Home
                </Link>
                <h1 className={`text-5xl font-bold mb-4 ${headingColor}`}>Manuale Utente</h1>
                <p className={`text-xl ${textSubtle}`}>La guida definitiva per configurare e ottenere il massimo da NetNote.</p>
            </motion.div>

            {/* 1. Installazione */}
            <Section title="1. Installazione e Primo Avvio" icon={Download}>
                <p className="mb-4">
                    NetNote è un'applicazione desktop standalone. Non richiede installazione, è un eseguibile portatile (o installabile a seconda della versione).
                </p>
                <div className={`p-4 rounded-lg border border-yellow-500/20 bg-yellow-500/5 mb-6`}>
                    <h4 className="flex items-center gap-2 font-bold text-yellow-500 mb-2">
                        <AlertTriangle className="w-4 h-4" /> Avviso di Sicurezza Windows
                    </h4>
                    <p className="text-sm opacity-90">
                        Poiché NetNote non è ancora firmato digitalmente con un certificato costoso ($$$), Windows potrebbe mostrare "SmartScreen ha protetto il tuo PC".
                        <br />
                        Per avviare: Clicca su <strong>Ulteriori Informazioni</strong> {'>'} <strong>Esegui Comunque</strong>.
                    </p>
                </div>
            </Section>

            {/* 2. Audio Masterclass */}
            <Section title="2. Configurazione Audio: In Loco vs Remoto" icon={Mic}>
                <p className="mb-4">
                    La qualità della trascrizione dipende da questa impostazione. NetNote offre due modalità di ascolto:
                </p>

                <div className="grid md:grid-cols-2 gap-6 my-6">
                    <div className={`p-6 rounded-xl border ${cardBg}`}>
                        <h3 className={`text-xl font-bold mb-2 flex items-center gap-2 ${headingColor}`}>
                            <span className="w-3 h-3 rounded-full bg-green-500"></span> 🏢 In Loco
                        </h3>
                        <p className="text-sm opacity-80 mb-3">
                            Per riunioni fisiche, uffici, appunti vocali personali.
                        </p>
                        <ul className="text-sm space-y-2 list-disc list-inside opacity-70">
                            <li>Registra <strong>SOLO il Microfono</strong>.</li>
                            <li>Ignora l'audio del PC (YouTube, Spotify, etc).</li>
                            <li>Ideale per evitare eco se non usi cuffie.</li>
                        </ul>
                    </div>

                    <div className={`p-6 rounded-xl border ${cardBg}`}>
                        <h3 className={`text-xl font-bold mb-2 flex items-center gap-2 ${headingColor}`}>
                            <span className="w-3 h-3 rounded-full bg-white"></span> 💻 Remoto / Call
                        </h3>
                        <p className="text-sm opacity-80 mb-3">
                            Per Zoom, Google Meet, Teams, Skype.
                        </p>
                        <ul className="text-sm space-y-2 list-disc list-inside opacity-70">
                            <li>Registra <strong>Microfono + Audio PC</strong>.</li>
                            <li>Distingue la tua voce da quella degli altri.</li>
                            <li><strong>Richiede:</strong> Permessi (Privacy) su macOS e Windows.</li>
                        </ul>
                    </div>
                </div>

                <h4 className={`font-bold text-lg mb-2 ${headingColor}`}>Problemi Audio?</h4>
                <p className="mb-2 text-sm">Se senti "eco" o non si disattiva l'audio di sistema:</p>
                <ol className="list-decimal list-inside space-y-2 text-sm ml-2 opacity-80">
                    <li>Vai in <strong>Impostazioni {'>'} Sistema</strong>.</li>
                    <li>Controlla la tendina <strong>Microfono</strong>.</li>
                    <li><strong>NON</strong> lasciare "Predefinito". Seleziona esplicitamente il tuo dispositivo (es. "Focusrite USB" o "Microfono Webcam").</li>
                    <li>A volte "Predefinito" su Windows punta a "Missaggio Stereo", che causa loop audio.</li>
                </ol>
            </Section>

            {/* 3. Intelligenza Artificiale */}
            <Section title="3. Intelligenza Artificiale (Ollama)" icon={Brain}>
                <p className="mb-4">
                    NetNote non invia i tuoi dati a OpenAI o Google. Usa modelli che girano sul tuo PC grazie a <strong>Ollama</strong>.
                </p>

                <h4 className={`font-bold mt-6 mb-3 ${headingColor}`}>Guida Rapida ai Modelli</h4>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm border-collapse">
                        <thead>
                            <tr className="border-b border-white/10 text-xs uppercase tracking-wider opacity-60">
                                <th className="py-2">Modello</th>
                                <th className="py-2">RAM Richiesta</th>
                                <th className="py-2">Ideale Per</th>
                            </tr>
                        </thead>
                        <tbody className="opacity-90">
                            <tr className="border-b border-white/5">
                                <td className="py-3 font-mono text-white">gemma:2b</td>
                                <td className="py-3">1.5 GB</td>
                                <td className="py-3">PC datati, velocità estrema. Riassunti semplici.</td>
                            </tr>
                            <tr className="border-b border-white/5">
                                <td className="py-3 font-mono text-white">mistral:latest</td>
                                <td className="py-3">4.1 GB</td>
                                <td className="py-3">Bilanciato. Ottimo italiano.</td>
                            </tr>
                            <tr className="border-b border-white/5">
                                <td className="py-3 font-mono text-blue-400">llama3:8b</td>
                                <td className="py-3">5.0 GB</td>
                                <td className="py-3">Ragionamento complesso, analisi approfondite.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div className="bg-black text-green-400 p-4 rounded-lg font-mono text-sm mt-6 border border-white/10 shadow-inner">
                    <p className="opacity-50 mb-2"># Per scaricare un modello, apri il terminale:</p>
                    <p>ollama pull mistral</p>
                    <p>ollama pull gemma:2b</p>
                </div>

                {/* Cloud Models Section */}
                <div className={`mt-8 p-6 rounded-xl border-2 border-white/20 bg-gradient-to-br from-white/5 to-gray-500/5 ${cardBg}`}>
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 rounded-lg bg-white/10">
                            <Globe className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h4 className={`font-bold text-xl ${headingColor}`}>
                                🆕 Novità: Supporto Ollama Cloud
                            </h4>
                            <p className="text-sm text-gray-400 font-medium">Potenza illimitata, privacy garantita</p>
                        </div>
                    </div>

                    <p className="mb-4 leading-relaxed">
                        Esegui modelli enormi come <strong className="text-white">Gemini 3 Flash</strong> o <strong className="text-white">GPT-OSS 120B</strong> direttamente dalla nuvola privata, mantenendo la velocità locale.
                    </p>

                    <div className="bg-black text-green-400 p-4 rounded-lg font-mono text-sm mb-4 border border-white/20 shadow-inner">
                        <p className="opacity-50 mb-2"># Modelli Cloud - Scaricali così:</p>
                        <p>ollama run gemini-3-flash-preview:latest</p>
                        <p>ollama run gpt-oss:120b-cloud</p>
                    </div>

                    <div className="bg-black/50 border border-white/20 rounded-lg p-4 mb-4">
                        <div className="flex items-center gap-2 text-white font-mono text-sm">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                            Modello Cloud attivato. <span className="text-green-400">Riservato e Veloce.</span>
                        </div>
                    </div>

                    <a
                        href="https://docs.ollama.com/cloud"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-white hover:text-gray-300 font-medium transition-colors"
                    >
                        📚 Documentazione Ollama Cloud →
                    </a>
                </div>
            </Section>

            {/* 4. Tips & Tricks */}
            <Section title="4. Trucchi Pro" icon={Settings}>
                <ul className="space-y-4">
                    <li className="flex gap-3">
                        <span className="font-bold text-white min-w-[60px]">CMD+R</span>
                        <div>Avvia una nuova registrazione immediatamente (da qualsiasi schermata).</div>
                    </li>
                    <li className="flex gap-3">
                        <span className="font-bold text-white min-w-[60px]">Edit</span>
                        <div>Puoi modificare il titolo generato automaticamente cliccandoci sopra.</div>
                    </li>
                    <li className="flex gap-3">
                        <span className="font-bold text-white min-w-[60px]">JSON</span>
                        <div>Tutte le tue note sono salvate in un database SQLite locale ultra-veloce. Puoi esportarle (Prossimamente).</div>
                    </li>
                </ul>
            </Section>

            {/* Footer */}
            <div className="mt-20 pt-10 border-t border-white/10 text-center text-sm opacity-60">
                <p>Hai ancora problemi? <a href="https://github.com/inferis995/netnote/issues" className="text-white hover:underline">Apri una Issue su GitHub</a>.</p>
            </div>

        </div>
    );
};

// Helper Component for Sections
const Section = ({ title, icon: Icon, children }: { title: string; icon: any; children: React.ReactNode }) => (
    <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-16"
    >
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-3 border-b border-current border-opacity-10 pb-2">
            <div className="p-2 rounded-lg bg-white/10 text-white">
                <Icon className="w-6 h-6" />
            </div>
            {title}
        </h2>
        <div className="pl-2 leading-relaxed opacity-90">
            {children}
        </div>
    </motion.section>
);

// Brain icon alias using Cpu
function Brain({ className }: { className?: string }) { return <Cpu className={className} />; }


import { Link } from 'react-router-dom';

interface DownloadProps {
    theme: 'light' | 'dark';
}

export function Download({ theme }: DownloadProps) {
    const isDark = theme === 'dark';

    const platforms = [
        {
            name: 'Windows',
            icon: (
                <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.9-1.801" />
                </svg>
            ),
            available: true,
            downloadUrl: '/NetNote_1.0.0_x64-setup.exe',
            version: '1.0.0',
            size: '~7.5 MB'
        },
        {
            name: 'macOS',
            icon: (
                <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
            ),
            available: false,
            version: 'Coming Soon',
            size: ''
        },
        {
            name: 'Linux',
            icon: (
                <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.504 0c-.155 0-.315.008-.48.021-4.226.333-3.105 4.807-3.17 6.298-.076 1.092-.3 1.953-1.05 3.02-.885 1.051-2.127 2.75-2.716 4.521-.278.832-.41 1.684-.287 2.489a.424.424 0 00-.11.135c-.26.268-.45.6-.663.839-.199.199-.485.267-.797.4-.313.136-.658.269-.864.68-.09.189-.136.394-.132.602 0 .199.027.4.055.536.058.399.116.728.04.97-.249.68-.28 1.145-.106 1.484.174.334.535.47.94.601.81.2 1.91.135 2.774.6.926.466 1.866.67 2.616.47.526-.116.97-.464 1.208-.946.587-.003 1.23-.269 2.26-.334.699-.058 1.574.267 2.577.2.025.134.063.198.114.333l.003.003c.391.778 1.113 1.132 1.884 1.071.771-.06 1.592-.536 2.257-1.306.631-.765 1.983-1.862 2.502-2.542.518-.68 1.132-1.9.535-3.185-.385-.878-1.136-1.342-1.913-1.467-.748-.112-1.587-.024-2.318.248a2.32 2.32 0 00-.1-.616c-.398-1.395-.981-2.438-1.697-3.166-.39-.397-.797-.697-1.179-.959-.396-.27-.755-.509-1.024-.746-.27-.238-.43-.47-.454-.715-.024-.244.1-.514.424-.794.32-.28.78-.518 1.332-.796.547-.278 1.177-.618 1.772-1.17.595-.553 1.157-1.328 1.432-2.394.274-1.066.25-2.387-.31-3.87-.56-1.482-1.547-3.15-3.372-4.5C14.346.29 13.352 0 12.504 0" />
                </svg>
            ),
            available: false,
            version: 'Coming Soon',
            size: ''
        }
    ];

    return (
        <div className="min-h-screen px-6 py-20">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <Link to="/" className="inline-flex items-center gap-2 mb-12 text-sm opacity-60 hover:opacity-100 transition-opacity">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Torna alla Home
                </Link>

                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">
                        Scarica <span className="font-light">Net</span><span className="font-bold">Note</span>
                    </h1>
                    <p className={`text-lg ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                        Trascrizione AI locale. Privacy totale. Nessun cloud.
                    </p>
                </div>

                {/* Platform Cards */}
                <div className="grid md:grid-cols-3 gap-6 mb-16">
                    {platforms.map((platform) => (
                        <div
                            key={platform.name}
                            className={`relative rounded-2xl p-8 text-center transition-all duration-300 ${isDark
                                ? 'bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700'
                                : 'bg-zinc-100 border border-zinc-200 hover:border-zinc-300'
                                } ${platform.available ? 'hover:scale-105' : 'opacity-60'}`}
                        >
                            {!platform.available && (
                                <div className="absolute top-4 right-4 px-2 py-1 text-xs font-bold rounded-full bg-white/20 text-white">
                                    Coming Soon
                                </div>
                            )}

                            <div className={`mb-6 ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
                                {platform.icon}
                            </div>

                            <h3 className="text-xl font-semibold mb-2">{platform.name}</h3>

                            {platform.available ? (
                                <>
                                    <p className={`text-sm mb-1 ${isDark ? 'text-zinc-500' : 'text-zinc-400'}`}>
                                        Versione {platform.version}
                                    </p>
                                    <p className={`text-xs mb-6 ${isDark ? 'text-zinc-600' : 'text-zinc-400'}`}>
                                        {platform.size}
                                    </p>
                                    <a
                                        href={platform.downloadUrl}
                                        download
                                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold bg-white hover:bg-gray-200 text-black transition-colors"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                        </svg>
                                        Download
                                    </a>
                                </>
                            ) : (
                                <p className={`text-sm ${isDark ? 'text-zinc-500' : 'text-zinc-400'}`}>
                                    {platform.version}
                                </p>
                            )}
                        </div>
                    ))}
                </div>

                {/* System Requirements */}
                <div className={`rounded-2xl p-8 mb-12 ${isDark ? 'bg-zinc-900/30 border border-zinc-800' : 'bg-zinc-50 border border-zinc-200'}`}>
                    <h2 className="text-xl font-semibold mb-6">Requisiti di Sistema</h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <h3 className={`font-medium mb-2 ${isDark ? 'text-zinc-300' : 'text-zinc-700'}`}>Windows</h3>
                            <ul className={`text-sm space-y-1 ${isDark ? 'text-zinc-500' : 'text-zinc-500'}`}>
                                <li>• Windows 10/11 (64-bit)</li>
                                <li>• 4GB RAM minimo (8GB consigliati)</li>
                                <li>• 500MB spazio disco</li>
                                <li>• Connessione internet per Ollama</li>
                            </ul>
                        </div>
                        <div>
                            <h3 className={`font-medium mb-2 ${isDark ? 'text-zinc-300' : 'text-zinc-700'}`}>Ollama (per AI)</h3>
                            <ul className={`text-sm space-y-1 ${isDark ? 'text-zinc-500' : 'text-zinc-500'}`}>
                                <li>• Ollama installato localmente</li>
                                <li>• Almeno un modello scaricato</li>
                                <li>• 4-12GB RAM extra per modelli</li>
                                <li>
                                    <Link to="/docs" className="text-white hover:text-gray-300">
                                        → Guida setup Ollama
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* GitHub Link */}
                <div className="text-center">
                    <p className={`text-sm mb-4 ${isDark ? 'text-zinc-500' : 'text-zinc-400'}`}>
                        NetNote è open source
                    </p>
                    <a
                        href="https://github.com/inferis995/netnote"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-3 px-6 py-3 rounded-xl font-medium transition-colors ${isDark
                            ? 'bg-zinc-800 hover:bg-zinc-700 text-white'
                            : 'bg-zinc-200 hover:bg-zinc-300 text-black'
                            }`}
                    >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                        </svg>
                        Vedi su GitHub
                    </a>
                </div>
            </div>
        </div>
    );
}

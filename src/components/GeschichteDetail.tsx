import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Heart, Settings, RotateCcw, RotateCw, CheckSquare, ListOrdered, List, Type, BookOpen, X, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

export interface LessonItem {
    title: string;
    iconType: 'check' | 'order' | 'list' | 'text' | 'book';
    count?: string;
    isPremium: boolean;
    type?: 'quiz' | 'vocabulary' | 'grammar';
    data?: any;
}

interface Option {
    title: string;
    description: string;
}

interface Props {
    lesson?: number;
    title: string;
    image: string;
    content: string;
    options: Option[];
    exercises: LessonItem[];
    vocabulary: LessonItem[];
    grammar: LessonItem[];
    audioUrl?: string;
    pdfUrl?: string;
}

const LessonCard = ({ item, onClick }: { item: LessonItem, onClick: () => void }) => {
    const renderIcon = (type: string) => {
        switch (type) {
            case 'check': return <CheckSquare className="w-5 h-5 text-gray-500" />;
            case 'order': return <ListOrdered className="w-5 h-5 text-gray-500" />;
            case 'list': return <List className="w-5 h-5 text-gray-500" />;
            case 'text': return <Type className="w-5 h-5 text-gray-500" />;
            case 'book': return <BookOpen className="w-5 h-5 text-gray-400" fill="currentColor" strokeWidth={1} />;
            default: return <List className="w-5 h-5 text-gray-500" />;
        }
    };

    return (
        <div onClick={onClick} className="border border-gray-200 rounded min-h-[120px] shadow-[0_1px_3px_0_rgba(0,0,0,0.05)] hover:shadow-md transition p-4 flex flex-col justify-between bg-white cursor-pointer relative group">
            <div className="flex justify-between items-start">
                <div className="text-gray-700 bg-gray-50 p-2 rounded-md">
                    {renderIcon(item.iconType)}
                </div>
                <div className="flex items-center gap-1">
                    {item.count && (
                        <span className="bg-orange-50 border border-orange-100 text-gray-600 text-[11px] font-medium px-2 py-0.5 rounded-l-md pr-3 -mr-2 z-0 whitespace-nowrap">
                            {item.count}
                        </span>
                    )}
                    {item.isPremium ? (
                        <span className="bg-[#f59e0b] text-white text-[10px] font-bold px-2 py-1 rounded-sm tracking-wide uppercase z-10 shadow-sm whitespace-nowrap">
                            PREMIUM
                        </span>
                    ) : (
                        <span className="bg-[#007bff] text-white text-[10px] font-bold px-2 py-1 rounded-sm tracking-wide uppercase z-10 shadow-sm whitespace-nowrap">
                            FREE
                        </span>
                    )}
                </div>
            </div>
            <div className="mt-4">
                <h3 className="text-gray-700 font-medium text-sm group-hover:text-blue-600 transition-colors">{item.title}</h3>
            </div>
        </div>
    );
};

const QuizRenderer = ({ data }: { data: any[] }) => {
    const [answers, setAnswers] = useState<Record<number, any>>({});
    const [submitted, setSubmitted] = useState(false);

    const score = Object.keys(answers).filter((idx) => answers[Number(idx)] === data[Number(idx)].a).length;

    return (
        <div className="space-y-6">
            {data.map((q, i) => {
                const isCorrect = answers[i] === q.a;
                return (
                    <div key={i} className={`p-4 border rounded shadow-sm ${submitted ? (isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200') : 'bg-white'}`}>
                        <p className="font-semibold mb-3">{i + 1}. {q.q}</p>
                        {q.type === 'tf' && (
                            <div className="flex gap-4">
                                <button 
                                    disabled={submitted}
                                    onClick={() => setAnswers({...answers, [i]: true})}
                                    className={`px-4 py-2 border rounded transition ${answers[i] === true ? 'bg-blue-600 text-white border-blue-600' : 'hover:bg-gray-50'}`}>True</button>
                                <button 
                                    disabled={submitted}
                                    onClick={() => setAnswers({...answers, [i]: false})}
                                    className={`px-4 py-2 border rounded transition ${answers[i] === false ? 'bg-blue-600 text-white border-blue-600' : 'hover:bg-gray-50'}`}>False</button>
                            </div>
                        )}
                        {q.type === 'mc' && (
                            <div className="space-y-2">
                                {q.options.map((opt: string, j: number) => (
                                    <button 
                                        key={j}
                                        disabled={submitted}
                                        onClick={() => setAnswers({...answers, [i]: opt})}
                                        className={`block w-full text-left px-4 py-2 border rounded transition ${answers[i] === opt ? 'bg-blue-600 text-white border-blue-600' : 'hover:bg-gray-50'}`}>
                                        {opt}
                                    </button>
                                ))}
                            </div>
                        )}
                        {submitted && !isCorrect && (
                            <p className="mt-3 text-sm text-red-600 font-medium">Correct answer: {String(q.a)}</p>
                        )}
                    </div>
                );
            })}
            
            <div className="pt-4 border-t">
                {!submitted ? (
                    <button 
                        onClick={() => setSubmitted(true)}
                        disabled={Object.keys(answers).length < data.length}
                        className="bg-blue-600 text-white px-6 py-2 rounded font-bold disabled:opacity-50"
                    >
                        Check Answers
                    </button>
                ) : (
                    <div className="flex items-center justify-between">
                        <p className="font-bold text-lg">Your Score: {score} / {data.length}</p>
                        <button 
                            onClick={() => { setSubmitted(false); setAnswers({}); }}
                            className="text-blue-600 hover:text-blue-800 font-medium bg-blue-50 px-4 py-2 rounded"
                        >
                            Try Again
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

const ExerciseRenderer = ({ item }: { item: LessonItem }) => {
    if (!item.data) return <p className="text-gray-500 italic p-8 text-center bg-gray-50 rounded">No content available for this exercise yet.</p>;

    if (item.type === 'vocabulary') {
        return (
            <div className="space-y-4">
                {item.data.map((v: any, i: number) => (
                    <div key={i} className="p-4 border rounded shadow-sm bg-white">
                        <h4 className="font-bold text-lg text-blue-600">{v.word}</h4>
                        <p className="text-gray-700 mt-1">{v.meaning}</p>
                        {v.example && <p className="text-gray-500 italic mt-2 border-l-2 border-gray-200 pl-3">"{v.example}"</p>}
                    </div>
                ))}
            </div>
        );
    }
    
    if (item.type === 'quiz') {
        return <QuizRenderer data={item.data} />;
    }

    if (item.type === 'grammar') {
        return (
            <div className="prose max-w-none text-gray-700 whitespace-pre-wrap leading-relaxed p-4 bg-yellow-50 rounded border border-yellow-100">
                {item.data}
            </div>
        );
    }

    return <p className="text-gray-500">Unknown exercise type.</p>;
};

export default function GeschichteDetail({ lesson, title, image, content, options, exercises, vocabulary, grammar, audioUrl, pdfUrl }: Props) {
    const [showSettings, setShowSettings] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [playbackSpeed, setPlaybackSpeed] = useState(1.0);
    const [speaker, setSpeaker] = useState<'woman' | 'man'>('woman');
    const [selectedOption, setSelectedOption] = useState<number | null>(null);
    const [sentenceMode, setSentenceMode] = useState(false);
    const [selectedLesson, setSelectedLesson] = useState<LessonItem | null>(null);
    const [progress, setProgress] = useState(0);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
        if (audioUrl) {
            audioRef.current = new Audio(audioUrl);
            const audio = audioRef.current;

            const updateProgress = () => {
                const p = (audio.currentTime / audio.duration) * 100;
                setProgress(p);
            };

            const handleEnded = () => {
                if (audioRef.current) {
                    audioRef.current.currentTime = 0;
                }
                setIsPlaying(false);
                setProgress(0);
            };

            audio.addEventListener('timeupdate', updateProgress);
            audio.addEventListener('ended', handleEnded);

            return () => {
                audio.removeEventListener('timeupdate', updateProgress);
                audio.removeEventListener('ended', handleEnded);
                audio.pause();
                audio.src = ""; // Clean up source to stop loading
            };
        }
    }, [audioUrl]);

    useEffect(() => {
        if (!audioRef.current) return;
        if (isPlaying) {
            audioRef.current.playbackRate = playbackSpeed;
            audioRef.current.play().catch(e => {
                console.warn("Audio play error (expected if no user interaction):", e);
                setIsPlaying(false);
            });
        } else {
            audioRef.current.pause();
        }
    }, [isPlaying, audioUrl]);

    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.playbackRate = playbackSpeed;
        }
    }, [playbackSpeed]);

    const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!audioRef.current) return;
        const duration = audioRef.current.duration;
        if (isNaN(duration) || !isFinite(duration)) return;
        
        const rect = e.currentTarget.getBoundingClientRect();
        const p = (e.clientX - rect.left) / rect.width;
        const newTime = p * duration;
        audioRef.current.currentTime = newTime;
        setProgress(p * 100);
    };

    const skipForward = () => {
        if (!audioRef.current) return;
        audioRef.current.currentTime = Math.min(audioRef.current.duration, audioRef.current.currentTime + 5);
    };

    const skipBackward = () => {
        if (!audioRef.current) return;
        audioRef.current.currentTime = Math.max(0, audioRef.current.currentTime - 5);
    };

    return (
        <main className="max-w-3xl mx-auto px-4 py-12 space-y-12">
            {/* Story Image */}
            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full"
            >
                <img src={image} alt={title} className="w-full rounded-lg shadow-sm" loading="lazy" />
            </motion.div>

            {/* Story Title & Play */}
            <div className="text-center space-y-4">
                {lesson && (
                    <span className="bg-[#007bff] text-white text-xs font-black uppercase tracking-widest px-3 py-1.5 rounded-full shadow-sm mb-2 inline-block">Lesson {lesson}</span>
                )}
                <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
                <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="flex flex-col items-center gap-6"
                >
                    <div className="flex items-center gap-6">
                        <button onClick={skipBackward} className="focus:outline-none p-2 hover:bg-gray-100 rounded-full transition-colors active:scale-90"><RotateCcw className="w-6 h-6 text-gray-500 cursor-pointer hover:text-gray-700" /></button>
                        <button 
                            onClick={() => setIsPlaying(!isPlaying)}
                            className="bg-blue-600 text-white font-bold w-40 py-3 rounded-full hover:bg-blue-700 transition flex items-center justify-center shadow-lg focus:outline-none active:scale-95"
                        >
                            {isPlaying ? <Pause className="w-6 h-6 mr-2" /> : <Play className="w-6 h-6 mr-2" />}
                            {isPlaying ? 'Pause' : 'Play'}
                        </button>
                        <button onClick={skipForward} className="focus:outline-none p-2 hover:bg-gray-100 rounded-full transition-colors active:scale-90"><RotateCw className="w-6 h-6 text-gray-500 cursor-pointer hover:text-gray-700" /></button>
                    </div>
                    <div className="w-full max-w-lg bg-gray-200 h-2 rounded-full relative cursor-pointer mx-auto" onClick={handleProgressClick}>
                        <div className="bg-blue-600 h-2 rounded-full absolute left-0 top-0 transition-all duration-100" style={{ width: `${progress}%` }}></div>
                        <div className="w-5 h-5 bg-blue-600 rounded-full absolute -top-1.5 border-2 border-white shadow-md transition-all duration-100" style={{ left: `calc(${progress}% - 10px)` }}></div>
                    </div>
                    <div className="flex items-center gap-4 text-sm font-semibold">
                        <span className="text-[#4a77a5]">slow</span>
                        <div className="relative w-32 sm:w-48 h-3 bg-gray-200 rounded-full cursor-pointer group" onClick={(e) => {
                            const rect = e.currentTarget.getBoundingClientRect();
                            const percent = (e.clientX - rect.left) / rect.width;
                            setPlaybackSpeed(0.5 + percent);
                        }}>
                            <div 
                                className="absolute left-0 top-0 h-full bg-[#e32111] rounded-full transition-all duration-75" 
                                style={{ width: `${(playbackSpeed - 0.5) * 100}%` }}
                            ></div>
                            <div 
                                className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-[#e32111] rounded-full shadow-lg z-10 transition-all duration-75 border-2 border-white" 
                                style={{ left: `${(playbackSpeed - 0.5) * 100}%` }}
                            ></div>
                        </div>
                        <span className="text-[#4a77a5]">fast</span>
                        <span className="text-xs text-gray-400 w-12 font-mono">x{playbackSpeed.toFixed(2)}</span>
                    </div>
                </motion.div>
            </div>

            {/* Story Content */}
            <article className="prose prose-lg mx-auto text-gray-700 leading-relaxed">
                <p className="whitespace-pre-wrap">{content}</p>
            </article>

            {/* Premium PDF Link */}
            <div className="text-center p-12 border border-red-100 bg-red-50/50 rounded-[2.5rem] shadow-sm">
                <button 
                    onClick={() => {
                        if (pdfUrl) {
                            window.open(pdfUrl, '_blank');
                        }
                    }}
                    className="text-red-600 font-bold border-2 border-red-500 px-12 py-4 rounded-xl bg-white hover:bg-red-50 transition-all focus:outline-none shadow-sm active:scale-95"
                >
                    Story as PDF
                </button>
                <p className="text-gray-600 mt-6 text-lg font-medium opacity-80">
                    {pdfUrl ? "Download or view the story as a high-quality PDF." : "The PDF is available for all texts with the Premium learning package."}
                </p>
            </div>

            {/* Options */}
            <section className="text-center space-y-6">
                <h2 className="text-2xl font-bold">What happens next?</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {options.map((option, index) => (
                        <div 
                            key={index} 
                            onClick={() => setSelectedOption(index)}
                            className={`p-6 border rounded-lg shadow-sm space-y-2 cursor-pointer transition-all ${selectedOption === index ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-200' : 'border-gray-200 hover:border-blue-300'}`}
                        >
                            <h3 className="font-bold text-gray-800">{option.title}</h3>
                            <p className="text-sm text-gray-600">{option.description}</p>
                        </div>
                    ))}
                </div>
            </section>
            
            {/* Exercises, Vocabulary, Grammar */}
            <section className="space-y-16 pt-8 max-w-4xl mx-auto">
                <div>
                  <h2 className="text-2xl font-medium text-center text-gray-800 mb-8">Questions about the text</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                     {exercises.map((ex, i) => <LessonCard key={i} item={ex} onClick={() => setSelectedLesson(ex)} />)}
                  </div>
                </div>

                <div>
                  <h2 className="text-2xl font-medium text-center text-gray-800 mb-8">Vocabulary</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     {vocabulary.map((voc, i) => <LessonCard key={i} item={voc} onClick={() => setSelectedLesson(voc)} />)}
                  </div>
                </div>

                <div>
                  <h2 className="text-2xl font-medium text-center text-gray-800 mb-8">Grammar</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     {grammar.map((gr, i) => <LessonCard key={i} item={gr} onClick={() => setSelectedLesson(gr)} />)}
                  </div>
                </div>

                {/* Settings Panel - fixed on bottom right */}
                <AnimatePresence>
                {showSettings && (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="fixed bottom-20 right-4 left-4 md:left-auto z-50 w-auto md:min-w-[500px] border border-gray-200 rounded-2xl p-6 text-sm text-gray-700 bg-white shadow-2xl"
                    >
                      <div className="flex flex-col gap-6">
                        <div className="flex flex-wrap items-center gap-4">
                          <span className="font-bold min-w-[100px]">Sentence Mode</span>
                          <div className="flex gap-2">
                            <button onClick={() => setSentenceMode(true)} className={`${sentenceMode ? 'bg-[#fff9e6] border-[#ffcf4d]' : 'text-gray-500 border-gray-100'} border px-4 py-1.5 rounded-lg shadow-sm text-xs font-bold transition focus:outline-none`}>on</button>
                            <button onClick={() => setSentenceMode(false)} className={`${!sentenceMode ? 'bg-[#fff9e6] border-[#ffcf4d]' : 'text-gray-500 border-gray-100'} border px-4 py-1.5 rounded-lg shadow-sm text-xs font-bold transition focus:outline-none`}>off</button>
                          </div>
                        </div>
                        
                        <div className="flex flex-wrap items-center gap-4 border-t pt-4">
                          <span className="font-bold min-w-[100px]">Speed</span>
                          <div className="flex items-center gap-3">
                            <input 
                                type="range" 
                                min="0.5"
                                max="1.5"
                                step="0.05"
                                className="w-32 h-1.5 bg-red-500 rounded-full appearance-none cursor-pointer" 
                                value={playbackSpeed} 
                                onChange={(e) => setPlaybackSpeed(Number(e.target.value))} 
                            />
                            <span className="font-mono font-bold text-red-600">{playbackSpeed.toFixed(2)}x</span>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 border-t pt-4">
                          <span className="font-bold min-w-[100px]">Speaker</span>
                          <div className="flex gap-2">
                            <button onClick={() => setSpeaker('woman')} className={`${speaker === 'woman' ? 'bg-[#fff9e6] border-[#ffcf4d]' : 'text-gray-500 border-gray-100'} border px-4 py-1.5 rounded-lg shadow-sm text-xs font-bold transition focus:outline-none`}>Woman</button>
                            <button onClick={() => setSpeaker('man')} className={`${speaker === 'man' ? 'bg-[#fff9e6] border-[#ffcf4d]' : 'text-gray-500 border-gray-100'} border px-4 py-1.5 rounded-lg shadow-sm text-xs font-bold transition focus:outline-none`}>Man</button>
                          </div>
                        </div>

                        <div className="hidden md:grid grid-cols-[auto,auto,auto,auto,auto,auto,auto,auto] gap-x-4 gap-y-2 mt-2 items-center text-[10px] uppercase tracking-wider text-gray-400">
                            <span className="font-bold">Pause</span>
                            <kbd className="bg-gray-100 border border-gray-200 px-2 py-0.5 rounded shadow-sm font-bold">Space</kbd>
                            
                            <span className="font-bold">Prev</span>
                            <kbd className="bg-gray-100 border border-gray-200 px-2 py-0.5 rounded shadow-sm font-bold">J</kbd>
                            
                            <span className="font-bold">Repeat</span>
                            <kbd className="bg-gray-100 border border-gray-200 px-2 py-0.5 rounded shadow-sm font-bold">K</kbd>
                            
                            <span className="font-bold">Next</span>
                            <kbd className="bg-gray-100 border border-gray-200 px-2 py-0.5 rounded shadow-sm font-bold">L</kbd>
                        </div>
                      </div>
                    </motion.div>
                )}
                </AnimatePresence>
                
                {/* Fixed Settings Trigger Button */}
                <button onClick={() => setShowSettings(!showSettings)} className="fixed bottom-4 right-4 z-50 flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-lg border border-gray-200 text-gray-700 hover:text-blue-600 hover:shadow-xl transition-all font-semibold focus:outline-none">
                  <Settings className="w-4 h-4" /> Settings
                </button>



            </section>

            {/* Premium Promo */}
            <motion.div 
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 20 }}
                viewport={{ once: true }}
                className="p-8 border border-gray-200 rounded-2xl bg-gray-50 flex flex-col md:flex-row items-center gap-8 shadow-sm"
            >
                <img src={image} alt="Promo" className="w-full md:w-48 h-48 md:h-32 object-cover rounded-xl shadow-md border-4 border-white" loading="lazy" />
                <div className="text-center md:text-left space-y-3">
                    <h3 className="text-2xl font-bold text-gray-900">Want to read everything?</h3>
                    <p className="text-gray-600 text-lg">Improve your English with LearnLantern Premium!</p>
                    <button className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-700 transition shadow-lg focus:outline-none active:scale-95">Start now</button>
                </div>
            </motion.div>
            
            {/* Mehr Geschichten */}
            <section>
              <h2 className="text-2xl font-bold mb-6">More stories for you</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 <Link to="/stories" className="border rounded-lg p-4 hover:shadow-md transition bg-white block text-gray-800">Vacation by the sea...</Link>
                 <Link to="/stories" className="border rounded-lg p-4 hover:shadow-md transition bg-white block text-gray-800">In the pizzeria...</Link>
              </div>
            </section>

            {/* Selected Lesson Modal */}
            {selectedLesson && (
                <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4">
                    <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col relative">
                        <div className="p-6 border-b flex justify-between items-center bg-gray-50 flex-shrink-0">
                            <h2 className="text-2xl font-bold text-gray-800">{selectedLesson.title}</h2>
                            <button onClick={() => setSelectedLesson(null)} className="text-gray-400 hover:text-gray-600 focus:outline-none">
                                <X className="w-6 h-6" />
                            </button>
                        </div>
                        <div className="p-6 overflow-y-auto">
                            {selectedLesson.isPremium ? (
                                <div className="text-center p-8 bg-orange-50 border border-orange-100 rounded-lg">
                                    <h3 className="text-xl font-bold text-orange-600 mb-2">Premium Feature</h3>
                                    <p className="text-gray-700">Please upgrade to Premium to access this content.</p>
                                </div>
                            ) : (
                                <ExerciseRenderer item={selectedLesson} />
                            )}
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}


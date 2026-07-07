import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Play, Pause, RotateCcw, RotateCw, ArrowLeft } from 'lucide-react';

const charactersData: Record<string, {name: string, img: string, age: number, job: string, hobbies: string, description: string}> = {};

export default function CharacterDetail() {
    const { name } = useParams<{ name: string }>();
    const character = charactersData[name?.toLowerCase() as keyof typeof charactersData];
    const [isPlaying, setIsPlaying] = useState(false);
    const [playbackSpeed, setPlaybackSpeed] = useState(85);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        if (!isPlaying) return;
        const interval = setInterval(() => {
            setProgress(p => {
                if (p >= 100) {
                    setIsPlaying(false);
                    return 0;
                }
                return p + (playbackSpeed / 100);
            });
        }, 100);
        return () => clearInterval(interval);
    }, [isPlaying, playbackSpeed]);

    if (!character) {
        return (
            <main className="max-w-4xl mx-auto px-4 py-8 font-sans text-gray-900">
                <div className="py-20 text-center text-gray-500 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                    <p className="text-lg font-medium">Character not found or no data available.</p>
                </div>
            </main>
        );
    }

    return (
        <main className="max-w-4xl mx-auto px-4 py-8 font-sans text-gray-900">
            <div className="flex gap-12">
                {/* Sidebar */}
                <aside className="w-48 space-y-6">
                    <Link to="/dialogues" className="bg-[#007bff] text-white px-4 py-2 rounded-md hover:bg-blue-700 font-semibold text-sm inline-flex items-center gap-2">
                        <ArrowLeft className="w-4 h-4" /> Dialogues
                    </Link>
                    <div className="text-sm font-semibold text-gray-700 cursor-pointer hover:text-blue-600 border-b border-gray-100 pb-2">CHARACTERS ↗</div>
                </aside>

                {/* Main Content */}
                <div className="flex-grow">
                    <div className="flex gap-8 items-start mb-12">
                        <div className="w-1/2">
                            <img src={character.img} alt={character.name} className="w-full rounded-lg shadow-sm" />
                        </div>
                        <div className="w-1/2 space-y-6">
                            <div>
                                <h3 className="text-sm font-bold text-gray-500 uppercase">Age</h3>
                                <p className="text-lg">{character.age}</p>
                            </div>
                            <div>
                                <h3 className="text-sm font-bold text-gray-500 uppercase">Job/Studies</h3>
                                <p className="text-lg">{character.job}</p>
                            </div>
                            <div>
                                <h3 className="text-sm font-bold text-gray-500 uppercase">Hobbies</h3>
                                <p className="text-lg">{character.hobbies}</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col items-center gap-4 mb-12">
                        <div className="flex items-center gap-6">
                            <button onClick={() => setProgress(Math.max(0, progress - 10))} className="focus:outline-none">
                                <RotateCcw className="w-5 h-5 text-gray-400 cursor-pointer hover:text-gray-700" />
                            </button>
                            <button 
                                onClick={() => setIsPlaying(!isPlaying)}
                                className="bg-[#007bff] text-white font-bold w-32 py-1.5 rounded-lg hover:bg-[#0056b3] transition-colors flex items-center justify-center focus:outline-none"
                            >
                                {isPlaying ? <Pause className="w-4 h-4 mr-1" /> : <Play className="w-4 h-4 mr-1" />}
                                {isPlaying ? 'Pause' : 'Play'}
                            </button>
                            <button onClick={() => setProgress(Math.min(100, progress + 10))} className="focus:outline-none">
                                <RotateCw className="w-5 h-5 text-gray-400 cursor-pointer hover:text-gray-700" />
                            </button>
                        </div>
                        <div className="w-full bg-gray-100 h-1 rounded-full relative cursor-pointer" onClick={(e) => {
                            const rect = e.currentTarget.getBoundingClientRect();
                            setProgress(((e.clientX - rect.left) / rect.width) * 100);
                        }}>
                            <div className="bg-[#007bff] h-1 rounded-full transition-all duration-100" style={{ width: `${progress}%` }}></div>
                            <div className="w-3 h-3 bg-[#007bff] rounded-full absolute -top-1 shadow-sm transition-all duration-100" style={{ left: `calc(${progress}% - 6px)` }}></div>
                        </div>
                        <div className="flex items-center gap-4 text-sm font-medium">
                            <span className="text-[#4a77a5]">slow</span>
                            <div className="relative w-28 h-2 bg-[#efefef] rounded-full cursor-pointer" onClick={(e) => {
                                const rect = e.currentTarget.getBoundingClientRect();
                                setPlaybackSpeed(((e.clientX - rect.left) / rect.width) * 100);
                            }}>
                                <div className="absolute left-0 top-0 h-full bg-[#e32111] rounded-full" style={{ width: `${playbackSpeed}%` }}></div>
                                <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-[#e32111] rounded-full shadow-md z-10 transition-all" style={{ left: `${playbackSpeed}%` }}></div>
                            </div>
                            <span className="text-[#4a77a5]">fast</span>
                        </div>
                    </div>

                    <div className="max-w-2xl text-lg leading-relaxed text-gray-700 italic">
                        {character.description}
                    </div>
                </div>
            </div>
        </main>
    );
}

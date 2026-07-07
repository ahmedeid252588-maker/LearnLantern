import React, { useState, useEffect } from 'react';
import { Play, Pause, Heart, RotateCcw, RotateCw } from 'lucide-react';
import { Link } from 'react-router-dom';

const dialogueData: null | { title: string, characters: Record<string, {name: string, img: string}>, conversation: { speaker: string, text: string }[] } = null;

export default function DialogueDetail() {
    const [isPlaying, setIsPlaying] = useState(false);
    const [playbackSpeed, setPlaybackSpeed] = useState(85);
    const [progress, setProgress] = useState(0);
    const [isFavorite, setIsFavorite] = useState(false);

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

    if (!dialogueData) {
        return (
            <main className="max-w-4xl mx-auto px-4 py-8 font-sans text-gray-900 text-center">
                <div className="py-20 text-gray-500 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                    <p className="text-lg font-medium">Dialogue not found or no data available.</p>
                </div>
            </main>
        );
    }

    return (
        <main className="max-w-4xl mx-auto px-4 py-8 font-sans text-gray-900">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <Link to="/dialogues" className="bg-[#007bff] text-white px-4 py-2 rounded-md hover:bg-blue-700 font-semibold text-sm transition">
                    ← Dialogues
                </Link>
                <div className="flex items-center gap-4">
                    <div className="flex flex-col items-center">
                        <span className="bg-[#007bff] text-white text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-md mb-1">Lesson</span>
                        <h1 className="text-3xl font-bold tracking-tight">{dialogueData.title}</h1>
                    </div>
                    <button onClick={() => setIsFavorite(!isFavorite)} className="focus:outline-none">
                        <Heart className={`w-6 h-6 transition-colors ${isFavorite ? 'text-red-500 fill-red-500' : 'text-gray-300 hover:text-red-400'}`} />
                    </button>
                </div>
                <div className="w-20"></div> {/* Spacer for symmetry */}
            </div>

            {/* Characters Section at top */}
            <div className="flex justify-center items-center gap-16 mb-8">
                {Object.keys(dialogueData.characters).map(key => (
                    <div key={key} className="flex flex-col items-center">
                        <img src={dialogueData.characters[key].img} alt={dialogueData.characters[key].name} className="w-48 h-48 rounded-lg object-cover mb-3 shadow-md" />
                        <span className="font-bold text-lg">{dialogueData.characters[key].name}</span>
                        <Link to={`/charakter/${key}`} className="text-sm text-blue-600 hover:underline">Who is this?</Link>
                    </div>
                ))}
            </div>

            {/* Audio & Dialogue */}
            <div className="flex flex-col items-center w-full max-w-2xl mx-auto">
                <div className="flex items-center gap-6 mb-6">
                    <button onClick={() => setProgress(Math.max(0, progress - 10))} className="focus:outline-none">
                        <RotateCcw className="w-5 h-5 text-gray-400 cursor-pointer hover:text-gray-700" />
                    </button>
                    <button 
                        onClick={() => setIsPlaying(!isPlaying)}
                        className="bg-[#007bff] text-white font-bold w-32 py-1.5 rounded-lg hover:bg-blue-700 transition flex justify-center items-center focus:outline-none"
                    >
                        {isPlaying ? <Pause className="w-4 h-4 mr-1" /> : <Play className="w-4 h-4 mr-1" />}
                        {isPlaying ? 'Pause' : 'Play'}
                    </button>
                    <button onClick={() => setProgress(Math.min(100, progress + 10))} className="focus:outline-none">
                        <RotateCw className="w-5 h-5 text-gray-400 cursor-pointer hover:text-gray-700" />
                    </button>
                </div>
                <div className="w-64 bg-gray-200 h-1 rounded-full relative mb-6 cursor-pointer" onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    setProgress(((e.clientX - rect.left) / rect.width) * 100);
                }}>
                    <div className="bg-blue-600 h-1 rounded-full transition-all duration-100" style={{ width: `${progress}%` }}></div>
                    <div className="w-3 h-3 bg-blue-600 rounded-full absolute -top-1 shadow-sm transition-all duration-100" style={{ left: `calc(${progress}% - 6px)` }}></div>
                </div>
                <div className="flex items-center gap-4 text-sm font-medium mb-12">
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

                {/* Chat Bubbles */}
                <div className="space-y-4 w-full">
                    {dialogueData.conversation.map((msg, idx) => (
                        <div key={idx} className={`flex ${msg.speaker === Object.values(dialogueData.characters)[0].name ? 'justify-start' : 'justify-end'}`}>
                            <div className={`px-4 py-2 rounded-lg text-lg border ${msg.speaker === Object.values(dialogueData.characters)[0].name 
                                ? 'border-[#ffcf4d] bg-[#fff9e6] rounded-bl-none' 
                                : 'border-gray-200 bg-white shadow-sm rounded-br-none'}`}>
                                {msg.text}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}

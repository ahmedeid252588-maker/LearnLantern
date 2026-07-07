import React, { useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, Settings, Maximize2, Heart, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const sceneData: null | { title: string, img: string, manuscript: string, exercises: {question: string, options: string[]}[] } = null;

export default function InteractiveStoryDetail() {
    const [isPlaying, setIsPlaying] = useState(false);
    const [isFavorite, setIsFavorite] = useState(false);
    const [activeTab, setActiveTab] = useState<'manuscript' | 'exercises'>('manuscript');
    const [showSettings, setShowSettings] = useState(false);

    if (!sceneData) {
        return (
            <main className="max-w-[1400px] mx-auto px-4 py-8 font-sans text-gray-900 text-center">
                <div className="py-20 text-gray-500 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                    <p className="text-lg font-medium">Story scene not found or no data available.</p>
                </div>
            </main>
        );
    }

    return (
        <main className="max-w-[1400px] mx-auto px-4 py-6">
            <div className="flex flex-col md:flex-row gap-8">
                {/* Left Sidebar */}
                <aside className="w-full md:w-64 space-y-4">
                    <Link to="/stories" className="bg-blue-600 text-white px-4 py-2 rounded-md flex items-center gap-2 hover:bg-blue-700 w-fit">
                        <ArrowLeft className="w-4 h-4" /> All Scenes
                    </Link>
                    <div className="text-sm font-semibold text-gray-900">Story Title</div>
                    <div className="text-xs font-bold text-gray-500 uppercase">Chronicle</div>
                    <div className="space-y-2">
                        <div className="bg-[#fff9e6] p-2 rounded border border-[#ffcf4d] text-sm cursor-pointer hover:bg-[#fff0c2] transition-colors">{sceneData.title}</div>
                        <div className="text-sm text-gray-400 p-2 cursor-pointer hover:bg-gray-100 rounded transition-colors">?</div>
                    </div>
                </aside>

                {/* Main Content */}
                <div className="flex-grow space-y-6">
                    <div className="flex justify-between items-center">
                        <h1 className="text-3xl font-bold">{sceneData.title}</h1>
                        <button onClick={() => setIsFavorite(!isFavorite)} className="focus:outline-none">
                            <Heart className={`w-6 h-6 transition-colors ${isFavorite ? 'text-red-500 fill-red-500' : 'text-gray-300 hover:text-red-400'}`} />
                        </button>
                    </div>

                    {/* Video Area */}
                    <div className="relative bg-gray-900 rounded-lg overflow-hidden aspect-video group">
                        <img src={sceneData.img} alt="Scene" className="w-full h-full object-cover opacity-80" />
                        <div className="absolute inset-0 flex flex-col justify-center items-center">
                            <button 
                                onClick={() => setIsPlaying(!isPlaying)}
                                className="w-16 h-16 bg-white/30 rounded-full flex items-center justify-center cursor-pointer hover:bg-white/50 transition-colors focus:outline-none"
                            >
                                {isPlaying ? <Pause className="w-8 h-8 text-white fill-white" /> : <Play className="w-8 h-8 text-white fill-white ml-2" />}
                            </button>
                            {isPlaying && (
                                <div className="absolute bottom-16 bg-white px-6 py-3 rounded-lg text-lg font-medium shadow-lg animate-pulse">
                                    Subtitle text would appear here.
                                </div>
                            )}
                        </div>
                        {/* Video Controls */}
                        <div className="absolute bottom-0 w-full p-4 bg-gradient-to-t from-black/70 to-transparent flex items-center justify-between text-white opacity-0 group-hover:opacity-100 transition-opacity">
                            <div className="flex gap-4">
                                <button className="hover:text-blue-400 focus:outline-none"><SkipBack className="w-6 h-6 cursor-pointer" /></button>
                                <button onClick={() => setIsPlaying(!isPlaying)} className="hover:text-blue-400 focus:outline-none">
                                    {isPlaying ? <Pause className="w-6 h-6 cursor-pointer" /> : <Play className="w-6 h-6 cursor-pointer" />}
                                </button>
                                <button className="hover:text-blue-400 focus:outline-none"><SkipForward className="w-6 h-6 cursor-pointer" /></button>
                            </div>
                            <div className="flex gap-4">
                                <button onClick={() => setShowSettings(!showSettings)} className="hover:text-blue-400 focus:outline-none"><Settings className="w-6 h-6 cursor-pointer" /></button>
                                <button className="hover:text-blue-400 focus:outline-none"><Maximize2 className="w-6 h-6 cursor-pointer" /></button>
                            </div>
                        </div>
                    </div>

                    {/* Tabs */}
                    <div className="flex gap-4 border-b border-gray-200">
                        <button 
                            onClick={() => setActiveTab('manuscript')}
                            className={`font-semibold pb-2 transition-colors focus:outline-none ${activeTab === 'manuscript' ? 'text-gray-900 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-900'}`}
                        >
                            Manuscript + PDF
                        </button>
                        <button 
                            onClick={() => setActiveTab('exercises')}
                            className={`font-semibold pb-2 transition-colors focus:outline-none ${activeTab === 'exercises' ? 'text-gray-900 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-900'}`}
                        >
                            Exercises
                        </button>
                    </div>

                    {/* Tab Content */}
                    <div className="py-4">
                        {activeTab === 'manuscript' ? (
                            <div className="space-y-4">
                                <p className="text-gray-700 leading-relaxed text-lg">
                                    {sceneData.manuscript}
                                </p>
                                <button className="mt-4 border border-blue-600 text-blue-600 px-4 py-2 rounded font-semibold hover:bg-blue-50 transition-colors">
                                    Download PDF
                                </button>
                            </div>
                        ) : (
                            <div className="space-y-6">
                                {sceneData.exercises.map((exercise, index) => (
                                    <div key={index} className="space-y-4">
                                        <h3 className="font-bold text-gray-900 text-lg">Question {index + 1}:</h3>
                                        <p className="text-gray-700">{exercise.question}</p>
                                        <div className="space-y-2">
                                            {exercise.options.map((opt, i) => (
                                                <button key={i} className="block w-full text-left p-3 border border-gray-200 rounded hover:border-blue-500 hover:bg-blue-50 transition-colors">
                                                    {opt}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Sidebar */}
                <aside className="w-full md:w-48 space-y-4 text-sm font-semibold text-gray-700 hidden md:block">
                    <div className="p-3 bg-[#fff9e6] rounded border border-[#ffcf4d] cursor-pointer">Scene</div>
                    <div 
                        className={`p-3 cursor-pointer rounded transition-colors ${activeTab === 'manuscript' ? 'bg-gray-100' : 'hover:bg-gray-50'}`}
                        onClick={() => setActiveTab('manuscript')}
                    >
                        Manuscript + PDF
                    </div>
                    <div 
                        className={`p-3 cursor-pointer rounded transition-colors ${activeTab === 'exercises' ? 'bg-gray-100' : 'hover:bg-gray-50'}`}
                        onClick={() => setActiveTab('exercises')}
                    >
                        Exercises
                    </div>
                </aside>
            </div>
            
            {/* Footer Settings Toggle */}
            <button 
                onClick={() => setShowSettings(!showSettings)}
                className="fixed bottom-4 right-4 flex items-center gap-2 cursor-pointer hover:text-blue-600 bg-white p-2 rounded shadow-lg border border-gray-200 z-50 transition-colors"
            >
              <Settings className="w-4 h-4" /> Settings
            </button>

            {/* Settings Modal/Panel */}
            {showSettings && (
                <div className="fixed bottom-16 right-4 w-80 bg-white border border-gray-200 rounded-lg shadow-2xl p-4 z-50 animate-in fade-in slide-in-from-bottom-4">
                    <h3 className="font-bold text-gray-900 mb-4">Video Settings</h3>
                    <div className="space-y-4">
                        <div>
                            <label className="text-sm text-gray-600 block mb-1">Playback Speed</label>
                            <input type="range" className="w-full" min="0.5" max="2" step="0.25" defaultValue="1" />
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Subtitles</span>
                            <input type="checkbox" className="toggle" defaultChecked />
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Auto-play next</span>
                            <input type="checkbox" className="toggle" />
                        </div>
                    </div>
                    <button 
                        onClick={() => setShowSettings(false)}
                        className="mt-6 w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                    >
                        Close
                    </button>
                </div>
            )}
        </main>
    );
}

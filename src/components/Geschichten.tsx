import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, Heart, Search, Headphones } from 'lucide-react';
import { motion } from 'motion/react';

const stories: { lesson: number, title: string, description: string, img: string, link: string, audio?: boolean, comingSoon?: boolean }[] = [
    {
        lesson: 1,
        title: "My Name is Adam",
        description: "Level: A1 Beginner • Topic: Introduction & Daily Life • Reading Time: 1 Minute",
        img: "https://bipupgzbamrmwguwzofu.supabase.co/storage/v1/object/public/Stories%20Photo/Story%201%20Level%20A1/60a2b781-da4b-4968-ac84-c74d05301489.jpg",
        link: "/stories/my-name-is-adam",
        audio: true
    }
];

const interactiveStories: { lesson: number, title: string, description: string, img: string, level: string, link?: string, comingSoon?: boolean }[] = [];

export default function Geschichten() {
    const [activeTab, setActiveTab] = useState('two-ends');
    const [activeLevel, setActiveLevel] = useState('All');

    return (
        <main className="max-w-6xl mx-auto px-4 py-16 space-y-12 font-sans">
            <h1 className="text-4xl font-extrabold text-center text-gray-900 tracking-tight">Learn English with Stories</h1>
            
            <div className="flex flex-col md:flex-row justify-center items-center gap-6 max-w-4xl mx-auto">
                <div className="flex bg-gray-100 p-1 rounded-lg">
                    {["All", "A1", "A2", "B1", "B2"].map((level) => (
                        <button 
                            key={level} 
                            onClick={() => setActiveLevel(level)}
                            className={`px-5 py-1.5 rounded-md text-sm font-bold transition-all ${activeLevel === level ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
                        >
                            {level}
                        </button>
                    ))}
                </div>
                
                <div className="flex items-center gap-4 w-full md:w-auto">
                    <div className="relative flex-grow md:w-64">
                        <Search className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" />
                        <input 
                            type="text" 
                            placeholder="Search ..." 
                            className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all" 
                        />
                    </div>
                </div>
            </div>

            <div className="flex justify-center gap-4 bg-gray-50 p-1 rounded-full w-fit mx-auto shadow-inner">
                <button 
                    onClick={() => setActiveTab('two-ends')}
                    className={`text-sm font-bold px-6 py-2 rounded-full transition-all ${activeTab === 'two-ends' ? 'bg-[#007bff] text-white shadow-md' : 'text-gray-500 hover:text-gray-700'}`}>
                    Normal
                </button>
                <button 
                    onClick={() => setActiveTab('interactive')}
                    className={`text-sm font-bold px-6 py-2 rounded-full transition-all ${activeTab === 'interactive' ? 'bg-[#007bff] text-white shadow-md' : 'text-gray-500 hover:text-gray-700'}`}>
                    Interactive
                </button>
            </div>

            {((activeTab === 'two-ends' && stories.length === 0) || (activeTab === 'interactive' && interactiveStories.length === 0)) ? (
                <div className="text-center py-20 text-gray-500 bg-gray-50 rounded-2xl border border-dashed border-gray-200 max-w-5xl mx-auto">
                    <p className="text-lg font-medium">No stories available right now.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto pt-4">
                    {activeTab === 'two-ends' && stories.map((story, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                        >
                            <Link to={story.link} className={`group flex flex-col sm:flex-row gap-6 border border-gray-100 rounded-2xl p-4 transition-all bg-white shadow-sm overflow-hidden relative ${story.comingSoon ? 'opacity-80 grayscale-[0.5] cursor-not-allowed' : 'hover:shadow-md hover:-translate-y-1'}`}>
                                <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
                                    <span className="bg-[#007bff] text-white text-[10px] font-black px-2 py-1 rounded-lg shadow-sm w-fit uppercase">LESSON {story.lesson}</span>
                                    {story.audio && (
                                        <span className="bg-green-500 text-white text-[10px] font-black px-2 py-1 rounded-lg shadow-sm w-fit uppercase flex items-center gap-1">
                                            <Headphones className="w-3 h-3" /> Audio
                                        </span>
                                    )}
                                    {story.comingSoon && (
                                        <span className="bg-orange-500 text-white text-[10px] font-black px-2 py-1 rounded-lg shadow-sm w-fit uppercase tracking-tighter">Coming Soon / قريبًا</span>
                                    )}
                                </div>
                                <img src={story.img} alt={story.title} className="w-full sm:w-32 h-48 sm:h-32 object-cover rounded-xl flex-shrink-0 shadow-sm group-hover:scale-105 transition-transform" loading="lazy" />
                                <div className="flex flex-col justify-center">
                                    <h3 className="font-bold text-xl text-gray-900 group-hover:text-blue-600 transition-colors mb-2">{story.title}</h3>
                                    <p className="text-sm text-gray-600 leading-relaxed">{story.description}</p>
                                    {!story.comingSoon && (
                                        <span className="text-blue-600 font-bold text-xs mt-3 uppercase tracking-wider group-hover:translate-x-1 transition-transform">Read →</span>
                                    )}
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                    
                    {activeTab === 'interactive' && interactiveStories.map((story, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.05 }}
                        >
                            <Link to={story.comingSoon ? "#" : (story.link || "/interaktive-geschichte-overview")} className={`group border border-gray-100 rounded-2xl transition-all bg-white shadow-sm overflow-hidden flex flex-col sm:flex-row ${story.comingSoon ? 'opacity-80 grayscale-[0.5] cursor-not-allowed' : 'hover:shadow-md hover:-translate-y-1'}`}>
                                <div className="sm:w-1/2 overflow-hidden relative">
                                    <img src={story.img} alt={story.title} className="w-full h-48 sm:h-full object-cover group-hover:scale-105 transition-transform" loading="lazy" />
                                    {story.comingSoon && (
                                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                            <span className="bg-orange-500 text-white text-xs font-black px-4 py-2 rounded-full shadow-lg">قريبًا / Coming Soon</span>
                                        </div>
                                    )}
                                </div>
                                <div className="p-6 flex flex-col justify-between sm:w-1/2 relative">
                                    <div>
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="flex flex-col gap-2">
                                                <span className="bg-[#007bff] text-white text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-md w-fit">LESSON {story.lesson}</span>
                                                <span className="bg-gray-100 text-gray-500 text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-md w-fit">{story.level}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className="bg-blue-600 text-white text-[10px] font-black px-2 py-1 rounded-md">NEW</span>
                                                <Heart className="w-5 h-5 text-gray-200 cursor-pointer hover:text-red-500 transition-colors" onClick={(e) => { e.preventDefault(); (e.currentTarget as Element).classList.toggle('text-red-500'); (e.currentTarget as Element).classList.toggle('fill-red-500'); }} />
                                            </div>
                                        </div>
                                        <h3 className="font-bold text-xl text-gray-900 group-hover:text-blue-600 transition-colors mb-2">{story.title}</h3>
                                        <p className="text-sm text-gray-600 leading-relaxed mb-4">{story.description}</p>
                                    </div>
                                    {!story.comingSoon && (
                                        <span className="text-blue-600 font-bold text-sm group-hover:translate-x-1 transition-transform">Play →</span>
                                    )}
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            )}
        </main>
    );
}

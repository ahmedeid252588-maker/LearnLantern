import React, { useState } from 'react';
import { Heart, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

const dialogues: { lesson: number, title: string, description: string, level: string, comingSoon?: boolean }[] = [];

export default function Dialoge() {
    const [activeFilter, setActiveFilter] = useState('All');
    const [search, setSearch] = useState('');

    const filteredDialogues = dialogues.filter(d => 
        (activeFilter === 'All' || d.level === activeFilter) &&
        (d.title.toLowerCase().includes(search.toLowerCase()) || d.description.toLowerCase().includes(search.toLowerCase()))
    );

    return (
        <main className="max-w-6xl mx-auto px-4 py-16 space-y-12 font-sans">
            <h1 className="text-4xl font-extrabold text-center text-gray-900 tracking-tight">Learn English with Dialogues</h1>
            
            <div className="flex flex-col md:flex-row justify-between items-center gap-6 max-w-4xl mx-auto">
                <div className="flex bg-gray-100 p-1 rounded-lg">
                    {['All', 'A1', 'A2', 'B1', 'B2'].map(filter => (
                        <button 
                            key={filter}
                            onClick={() => setActiveFilter(filter)}
                            className={`px-5 py-1.5 rounded-md text-sm font-bold transition-all ${activeFilter === filter ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
                        >
                            {filter}
                        </button>
                    ))}
                </div>
                
                <div className="flex items-center gap-4 w-full md:w-auto">
                    <div className="relative flex-grow md:w-64">
                        <Search className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" />
                        <input 
                            type="text" 
                            placeholder="Search ..." 
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all"
                        />
                    </div>
                    <button className="text-sm font-bold text-[#007bff] hover:underline whitespace-nowrap">Favorites</button>
                </div>
            </div>

            {filteredDialogues.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-4">
                    {filteredDialogues.map((dialogue, index) => (
                        <Link to={dialogue.comingSoon ? "#" : "/dialogues/marias-konzert"} key={index} className={`group border border-gray-100 rounded-2xl p-6 bg-white shadow-sm transition-all flex flex-col justify-between relative ${dialogue.comingSoon ? 'opacity-80 grayscale-[0.5] cursor-not-allowed' : 'hover:shadow-md hover:-translate-y-1'}`}>
                            <div>
                                <div className="flex justify-between items-start mb-3">
                                    <div className="flex flex-col gap-2">
                                        <span className="bg-[#007bff] text-white text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-md w-fit">LESSON {dialogue.lesson}</span>
                                        {dialogue.comingSoon && (
                                            <span className="bg-orange-500 text-white text-[10px] font-black px-2 py-1 rounded-md w-fit uppercase tracking-tighter">قريبًا / Coming Soon</span>
                                        )}
                                        <h3 className="font-bold text-xl text-gray-900 group-hover:text-blue-600 transition-colors">{dialogue.title}</h3>
                                    </div>
                                    <button 
                                        onClick={(e) => { e.preventDefault(); e.currentTarget.classList.toggle('text-red-500'); e.currentTarget.classList.toggle('fill-red-500'); }} 
                                        className="text-gray-300 hover:text-red-400 transition-colors focus:outline-none"
                                    >
                                        <Heart className="w-5 h-5 pointer-events-none" />
                                    </button>
                                </div>
                                <p className="text-gray-600 text-sm leading-relaxed">{dialogue.description || "An exciting dialogue in English."}</p>
                            </div>
                            <div className="flex justify-between items-center mt-6">
                                <span className="bg-gray-100 text-gray-500 text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-md">{dialogue.level}</span>
                                {!dialogue.comingSoon && (
                                    <span className="text-blue-600 font-bold text-sm group-hover:translate-x-1 transition-transform">Read →</span>
                                )}
                            </div>
                        </Link>
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 text-gray-500 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                    <p className="text-lg font-medium">No dialogues available right now.</p>
                </div>
            )}
        </main>
    );
}

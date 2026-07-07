import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ArrowLeft } from 'lucide-react';

const scenes: { title: string, description: string, img: string, tag?: string }[] = [];

export default function InteractiveStoryOverview() {
    return (
        <main className="max-w-6xl mx-auto px-4 py-8">
            <div className="flex gap-8">
                {/* Left Sidebar */}
                <aside className="w-64 space-y-6">
                    <Link to="/stories" className="text-blue-600 flex items-center gap-2 hover:underline transition">
                        <ArrowLeft className="w-4 h-4" /> Stories A1
                    </Link>
                    {scenes.length > 0 && (
                        <div>
                            <h2 className="text-xl font-bold text-gray-900">Story Title</h2>
                            <div className="mt-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Chronicle</div>
                            <div className="mt-2 space-y-2 text-sm text-gray-700">
                                <div className="font-semibold">Good Morning</div>
                                <div className="text-gray-400">↓</div>
                                <div>Talks with friend</div>
                                <div className="text-gray-400">↓</div>
                                <div className="text-gray-400">?</div>
                            </div>
                        </div>
                    )}
                </aside>

                {/* Main Content */}
                <div className="flex-grow">
                    <h1 className="text-3xl font-bold text-gray-900 mb-6 text-center">Interactive Story</h1>
                    <p className="text-gray-600 mb-8 text-center">What will happen next?</p>
                    
                    {scenes.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {scenes.map((scene, index) => (
                                <Link to="/interaktive-geschichte" key={index} className="border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition overflow-hidden bg-white block">
                                    <div className="relative">
                                        <img src={scene.img} alt={scene.title} className="w-full h-48 object-cover" />
                                        {scene.tag && (
                                            <span className={`absolute top-2 left-2 text-xs font-bold px-2 py-1 rounded-sm text-white ${scene.tag === 'START HERE' ? 'bg-blue-600' : 'bg-[#e5a500]'}`}>
                                                {scene.tag}
                                            </span>
                                        )}
                                    </div>
                                    <div className="p-4">
                                        <div className="flex justify-between items-start">
                                            <h3 className="font-semibold text-lg max-w-[80%]">{scene.title}</h3>
                                            <button onClick={(e) => { e.preventDefault(); (e.currentTarget as Element).classList.toggle('text-red-500'); (e.currentTarget as Element).classList.toggle('fill-red-500'); }} className="text-gray-300 hover:text-red-400 transition-colors focus:outline-none">
                                                <Heart className="w-5 h-5 pointer-events-none" />
                                            </button>
                                        </div>
                                        <p className="text-sm text-gray-600 mt-2">{scene.description}</p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20 text-gray-500 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                            <p className="text-lg font-medium">No scenes available right now.</p>
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
}

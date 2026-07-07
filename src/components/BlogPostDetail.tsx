import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUp } from 'lucide-react';

const blogPostData: null | { title: string, subtitle: string, image: string, content: string[] } = null;

export default function BlogPostDetail() {
    if (!blogPostData) {
        return (
            <main className="max-w-6xl mx-auto px-4 py-16 font-sans text-gray-900 text-center">
                <div className="py-20 text-gray-500 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                    <p className="text-lg font-medium">Blog post not found or no data available.</p>
                </div>
            </main>
        );
    }

    return (
        <main className="max-w-6xl mx-auto px-4 py-16 font-sans text-gray-900">
            <div className="flex gap-12">
                {/* Sidebar */}
                <aside className="w-48 space-y-3 flex-shrink-0">
                    <Link to="/stories" className="w-full bg-[#007bff] text-white px-4 py-2 rounded-md hover:bg-blue-700 font-bold text-xs flex items-center gap-2">
                        ← Stories
                    </Link>
                    <Link to="/dialogues" className="w-full bg-[#007bff] text-white px-4 py-2 rounded-md hover:bg-blue-700 font-bold text-xs flex items-center gap-2">
                        ← Dialogues
                    </Link>
                    <button className="w-full bg-[#007bff] text-white px-4 py-2 rounded-md hover:bg-blue-700 font-bold text-xs text-left leading-tight">
                        ← Scenes with Dialogues
                    </button>
                    <button className="w-full bg-[#007bff] text-white px-4 py-2 rounded-md hover:bg-blue-700 font-bold text-xs text-left">
                        ← Scenes
                    </button>
                    <Link to="/stories" className="w-full bg-[#007bff] text-white px-4 py-2 rounded-md hover:bg-blue-700 font-bold text-xs flex items-center gap-2">
                        ← Stories
                    </Link>
                    
                    <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="pt-12 text-center group cursor-pointer w-full focus:outline-none">
                        <ArrowUp className="w-8 h-8 text-[#007bff] mx-auto mb-2 group-hover:-translate-y-1 transition-transform" />
                        <p className="text-xs text-gray-500 font-medium leading-relaxed italic">
                            More resources for<br />learning English
                        </p>
                    </button>
                </aside>

                {/* Content */}
                <div className="flex-grow">
                    <header className="text-center mb-16">
                        <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">{blogPostData.title}</h1>
                        <h2 className="text-2xl font-bold text-[#007bff] hover:underline cursor-pointer border-b-2 border-blue-50 inline-block pb-1">
                            {blogPostData.subtitle}
                        </h2>
                    </header>

                    <div className="flex flex-col md:flex-row gap-12 mb-12 items-center">
                        <div className="md:w-1/2">
                            <img 
                                src={blogPostData.image} 
                                alt={blogPostData.title} 
                                className="w-full rounded-2xl"
                            />
                        </div>
                        <div className="md:w-1/2 space-y-6 text-lg text-gray-700 leading-relaxed">
                            {blogPostData.content.slice(0, 2).map((para, i) => (
                                <p key={i}>{para}</p>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-8 text-lg text-gray-700 leading-relaxed max-w-4xl">
                        {blogPostData.content.slice(2).map((para, i) => (
                            <p key={i}>{para}</p>
                        ))}
                    </div>
                </div>
            </div>
        </main>
    );
}

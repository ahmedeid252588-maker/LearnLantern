import React from 'react';

const blogPosts: { date: string, title: string, isNew?: boolean, path?: string }[] = [];

import { Link } from 'react-router-dom';

export default function Blog() {
    return (
        <main className="max-w-4xl mx-auto px-4 py-16 space-y-12 font-sans">
            <div className="text-center space-y-8">
                <h1 className="text-3xl md:text-4xl font-normal text-gray-900 tracking-tight">Dominik's World of Thoughts</h1>
                
                <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-800">Posts</h2>
                    
                    <div className="flex flex-col border-t border-gray-100">
                        {blogPosts.length > 0 ? (
                            blogPosts.map((post, index) => (
                                <Link 
                                    to={post.path || "#"} 
                                    key={index} 
                                    className={`group flex items-center py-4 border-b border-gray-100 transition-colors px-2 ${!post.path ? 'opacity-70 grayscale-[0.5] cursor-not-allowed' : 'hover:bg-gray-50'}`}
                                >
                                    <div className="w-24 flex-shrink-0">
                                        <span className="bg-[#ff9800] text-white text-[10px] font-bold px-2 py-0.5 rounded">
                                            {post.date}
                                        </span>
                                    </div>
                                    <div className="flex-grow">
                                        <h3 className="text-gray-800 font-medium group-hover:text-blue-600 transition-colors text-sm md:text-base">
                                            {post.title}
                                        </h3>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        {post.isNew && (
                                            <span className="bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                                                NEW
                                            </span>
                                        )}
                                        {!post.path && (
                                            <span className="bg-orange-500 text-white text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-tighter">
                                                قريبًا / Coming Soon
                                            </span>
                                        )}
                                    </div>
                                </Link>
                            ))
                        ) : (
                            <div className="text-center py-10 text-gray-500">
                                <p className="text-lg font-medium">No blog posts available right now.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
}

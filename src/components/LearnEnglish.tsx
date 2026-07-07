import React from 'react';
import { Link } from 'react-router-dom';

export default function LearnEnglish() {
    return (
        <main className="max-w-4xl mx-auto px-4 py-12 space-y-12">
            <h1 className="text-3xl font-bold text-center text-gray-900">Learn English</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Link to="/stories" className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-transform hover:-translate-y-1 bg-white block">
                    <span className="inline-block text-xs font-bold text-white bg-[#edae49] px-2 py-1 rounded-sm">A1 - B2</span>
                    <h3 className="text-xl font-semibold mt-2 text-gray-800">Stories</h3>
                </Link>
                <Link to="/dialogues" className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-transform hover:-translate-y-1 bg-white block">
                    <span className="inline-block text-xs font-bold text-white bg-[#edae49] px-2 py-1 rounded-sm">A1 - B2</span>
                    <h3 className="text-xl font-semibold mt-2 text-gray-800">Dialogues</h3>
                </Link>
            </div>

            <div className="flex justify-center">
                <div className="border border-gray-200 rounded-lg p-6 bg-white w-full md:w-1/2 text-center opacity-70 grayscale-[0.5] relative relative block">
                    <div className="absolute top-2 right-2">
                            <span className="bg-orange-500 text-white text-[10px] font-black px-2 py-1 rounded-md uppercase">Coming Soon / قريبًا</span>
                    </div>
                    <span className="inline-block text-xs font-bold text-white bg-[#edae49] px-2 py-1 rounded-sm">A1 - A2</span>
                    <h3 className="text-xl font-semibold mt-2 text-gray-800">Cheatsheet</h3>
                </div>
            </div>
        </main>
    );
}

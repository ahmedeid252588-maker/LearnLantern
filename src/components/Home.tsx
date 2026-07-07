import React from 'react';
import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
    return (
        <main className="max-w-6xl mx-auto px-4 py-16 space-y-20 font-sans">
            <section className="space-y-12">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 text-center tracking-tight">Discover Something New Today</h1>
                <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
                    <div className="md:w-5/12 space-y-10">
                        <p className="text-xl text-gray-700 leading-relaxed font-medium">
                            On this site, there will be learning materials on various topics. Currently, you can find resources for learning English.
                        </p>
                        <Link to="/learn-english" className="inline-block bg-[#007bff] text-white px-10 py-4 rounded-full font-bold text-lg shadow-md hover:bg-blue-700 transition-all">
                            Learn English
                        </Link>
                    </div>
                    <div className="md:w-7/12">
                        <img 
                            src="https://cdn.lernlaterne.de/img/index/lernlaterne.webp"
                            alt="A person sits under a lantern and reads"
                            className="w-full h-auto drop-shadow-xl"
                        />
                    </div>
                </div>
            </section>

            <section className="max-w-3xl space-y-6">
                <h2 className="text-3xl font-bold text-gray-900 tracking-tight">About LearnLantern</h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                    The idea for LearnLantern came about when I decided to go back to university about two years ago. I wanted to process the material I deal with in my studies here and share it with others. Although studying haven't quite worked out as planned so far, the vision of creating high-quality learning materials on all possible topics remains. I hope they will help people of all ages progress on their learning journey.
                </p>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold border-b border-gray-200 pb-2">About Me</h2>
                <p className="text-gray-700 leading-relaxed">
                    My name is Dominik. I have a Bachelor's degree in Cognitive Science and a Master's degree in Language Technology and Foreign Language Education. Currently, I work as an English teacher on italki and here at LearnLantern. Since April 2020, I have also been studying Mathematics and Cultural Studies at the FernUniversität in Hagen.
                </p>
            </section>
        </main>
    );
}

import React from 'react';
import GeschichteDetail from './GeschichteDetail';

const storyData: null | { lesson: number, title: string, image: string, content: string, options: any[], exercises: any[], vocabulary: any[], grammar: any[] } = null;

export default function StoryNewNeighbor() {
    if (!storyData) {
        return (
            <main className="max-w-[1400px] mx-auto px-4 py-8 font-sans text-gray-900 text-center">
                <div className="py-20 text-gray-500 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                    <p className="text-lg font-medium">Story not found or no data available.</p>
                </div>
            </main>
        );
    }

    return (
        <GeschichteDetail 
            lesson={storyData.lesson}
            title={storyData.title}
            image={storyData.image}
            content={storyData.content}
            options={storyData.options}
            exercises={storyData.exercises}
            vocabulary={storyData.vocabulary}
            grammar={storyData.grammar}
        />
    );
}

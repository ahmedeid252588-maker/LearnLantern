import React from 'react';
import GeschichteDetail, { LessonItem } from './GeschichteDetail';

const storyData = {
    lesson: 1,
    title: "My Name is Adam",
    image: "https://bipupgzbamrmwguwzofu.supabase.co/storage/v1/object/public/Stories%20Photo/Story%201%20Level%20A1/60a2b781-da4b-4968-ac84-c74d05301489.jpg",
    audioUrl: "https://bipupgzbamrmwguwzofu.supabase.co/storage/v1/object/public/Stories%20Photo/Story%201%20Level%20A1/openai-fm-alloy-friendly.mp3",
    pdfUrl: "https://bipupgzbamrmwguwzofu.supabase.co/storage/v1/object/public/Stories%20Photo/Story%201%20Level%20A1/My%20Name%20is%20Adam.pdf",
    content: "Hello! My name is Adam.\nI am 20 years old.\nI live in Cairo with my family.\nI have one brother and one sister.\n\nEvery morning, I drink tea and eat bread.\nI study English every day.\nI like football and music.\n\nToday, I meet a new friend at school.\nHis name is Sam.\nWe talk and laugh together.\n\nI am happy today.",
    options: [
        {
            title: "Adam plays football",
            description: "Read about Adam's football match with his friends."
        },
        {
            title: "Adam and Sam at school",
            description: "Find out what Adam and Sam do in their English class."
        }
    ],
    exercises: [
        { 
            title: "True or False?", iconType: "check", count: "5 Questions", isPremium: false, type: "quiz",
            data: [
                { q: "Adam is 20 years old.", a: true, type: "tf" },
                { q: "He lives in London.", a: false, type: "tf" },
                { q: "Adam has two brothers.", a: false, type: "tf" },
                { q: "He drinks tea every morning.", a: true, type: "tf" },
                { q: "He meets a new friend named Sam today.", a: true, type: "tf" }
            ]
        },
        { 
            title: "Multiple Choice Questions", iconType: "list", count: "3 Questions", isPremium: false, type: "quiz",
            data: [
                { q: "Where does Adam live?", options: ["London", "Cairo", "Paris"], a: "Cairo", type: "mc" },
                { q: "What does Adam drink every morning?", options: ["Milk", "Coffee", "Tea"], a: "Tea", type: "mc" },
                { q: "What does Adam like?", options: ["Football and music", "Basketball and reading", "Swimming and TV"], a: "Football and music", type: "mc" }
            ]
        }
    ] as LessonItem[],
    vocabulary: [
        { 
            title: "Vocabulary", iconType: "text", count: "16 Words", isPremium: false, type: "vocabulary",
            data: [
                { word: "Name", meaning: "اسم", example: "My name is Adam." },
                { word: "Years old", meaning: "سنة من العمر", example: "I am 20 years old." },
                { word: "Live", meaning: "يعيش", example: "I live in Cairo." },
                { word: "Family", meaning: "عائلة", example: "I live with my family." },
                { word: "Brother", meaning: "أخ", example: "I have one brother." },
                { word: "Sister", meaning: "أخت", example: "I have one sister." },
                { word: "Morning", meaning: "صباح", example: "Every morning, I drink tea." },
                { word: "Drink", meaning: "يشرب", example: "I drink tea every day." },
                { word: "Bread", meaning: "خبز", example: "I eat bread for breakfast." },
                { word: "Study", meaning: "يدرس", example: "I study English every day." },
                { word: "Football", meaning: "كرة القدم", example: "I like football." },
                { word: "Music", meaning: "موسيقى", example: "I listen to music." },
                { word: "Friend", meaning: "صديق", example: "Sam is my new friend." },
                { word: "School", meaning: "مدرسة", example: "I go to school." },
                { word: "Laugh", meaning: "يضحك", example: "We talk and laugh together." },
                { word: "Happy", meaning: "سعيد", example: "I am happy today." }
            ]
        }
    ] as LessonItem[],
    grammar: [
        { 
            title: "Present Simple Tense", iconType: "book", isPremium: false, type: "grammar",
            data: "We use the Present Simple tense to talk about habits, routines, and permanent situations.\n\nExamples from the text:\n- I am 20 years old. (Fact)\n- I live in Cairo. (Permanent situation)\n- I drink tea. (Habit/Routine)\n- I study English every day. (Routine)\n\nForm:\nSubject + Base Verb (+s/es for He/She/It)\n- I drink\n- He drinks\n- They play\n- She plays"
        }
    ] as LessonItem[]
};

export default function StoryAdam() {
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
            audioUrl={storyData.audioUrl}
            pdfUrl={storyData.pdfUrl}
        />
    );
}

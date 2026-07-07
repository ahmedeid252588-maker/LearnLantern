import React from 'react';

export default function Kontakt() {
    return (
        <main className="max-w-5xl mx-auto px-4 py-20 font-sans text-gray-900">
            <div className="text-center space-y-4 mb-16">
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Hello, my name is Dominik</h1>
                <p className="text-lg text-gray-600 font-medium">Do you have questions, ideas, or wishes? Contact me!</p>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-center gap-16">
                {/* Illustration */}
                <div className="w-full max-w-sm flex justify-center items-center p-6 bg-slate-50 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow">
                    {/* Glowing background highlights */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-amber-200/20 rounded-full blur-2xl group-hover:bg-amber-200/30 transition-colors" />
                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-200/10 rounded-full blur-2xl" />
                    
                    <svg className="w-full h-auto max-h-[300px]" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                        {/* Floor/Desk shadow */}
                        <ellipse cx="100" cy="170" rx="70" ry="10" fill="#E2E8F0" />
                        
                        {/* Desk */}
                        <path d="M40 160 H160 V165 H40 Z" fill="#94A3B8" />
                        <path d="M50 165 V175 H55 V165 Z" fill="#64748B" />
                        <path d="M145 165 V175 H150 V165 Z" fill="#64748B" />
                        
                        {/* Lantern Stand */}
                        <path d="M60 160 V60 H90 V70" stroke="#475569" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                        
                        {/* Lantern (LernLaterne brand) */}
                        {/* Glow */}
                        <circle cx="90" cy="85" r="25" fill="#FEF3C7" opacity="0.6" className="animate-pulse" style={{ animationDuration: '3s' }} />
                        <circle cx="90" cy="85" r="15" fill="#FDE68A" opacity="0.8" />
                        
                        {/* Lantern body */}
                        <path d="M85 70 H95 V75 H85 Z" fill="#334155" />
                        <path d="M80 75 H100 L95 95 H85 Z" fill="#F59E0B" stroke="#334155" strokeWidth="2.5" strokeLinejoin="round" />
                        <path d="M82 95 H98 V100 H82 Z" fill="#334155" />
                        {/* Glass details */}
                        <path d="M90 75 V95" stroke="#FFF" strokeWidth="1.5" opacity="0.5" />
                        
                        {/* Laptop */}
                        <path d="M110 160 H155 L160 157 H105 Z" fill="#CBD5E1" />
                        <path d="M115 130 H150 V157 H115 Z" fill="#475569" rx="1" />
                        {/* Laptop screen glow */}
                        <path d="M117 132 H148 V155 H117 Z" fill="#EFF6FF" />
                        <path d="M125 140 L132 145 L140 135" stroke="#93C5FD" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                        {/* Laptop base profile */}
                        <path d="M105 157 H160 V160 H105 Z" fill="#94A3B8" />
                        
                        {/* Person / Dominik (stylized modern avatar) */}
                        {/* Chair */}
                        <path d="M165 170 V140 H170 V170 Z" fill="#475569" />
                        <path d="M155 140 H175 V145 H155 Z" fill="#334155" />
                        
                        {/* Body / Torso */}
                        <path d="M150 170 C150 145 160 135 170 135 C180 135 185 145 185 170 Z" fill="#1E3A8A" />
                        
                        {/* Head */}
                        <circle cx="165" cy="115" r="14" fill="#FDBA74" />
                        {/* Hair */}
                        <path d="M153 115 C153 102 177 102 177 115 C177 105 153 105 153 115 Z" fill="#78350F" />
                        <path d="M152 112 C152 104 165 100 172 104 L175 110" fill="#78350F" />
                        
                        {/* Arms / Hands typing */}
                        <path d="M150 145 Q135 145 125 153" stroke="#FDBA74" strokeWidth="7.5" strokeLinecap="round" />
                        <path d="M150 145 Q135 145 125 153" stroke="#1E3A8A" strokeWidth="6" strokeLinecap="round" />
                        
                        {/* Coffee Mug */}
                        <path d="M95 160 H102 V150 H95 Z" fill="#EF4444" rx="0.5" />
                        <path d="M102 153 H104 V157 H102 Z" fill="#EF4444" strokeWidth="1" />
                        <path d="M96 148 Q98 145 100 148" stroke="#CBD5E1" strokeWidth="1" strokeLinecap="round" />
                    </svg>
                </div>

                {/* Contact List */}
                <div className="space-y-8 text-lg">
                    <div className="flex gap-4 items-baseline">
                        <span className="font-medium text-gray-500 min-w-[100px]">E-Mail</span>
                        <a href="mailto:dominik@lernlaterne.de" className="text-[#007bff] font-bold hover:underline">
                            dominik@lernlaterne.de
                        </a>
                    </div>
                    <div className="flex gap-4 items-baseline">
                        <span className="font-medium text-gray-500 min-w-[100px]">Instagram</span>
                        <a href="https://instagram.com/lernlaterne" className="text-[#007bff] font-bold hover:underline">
                            @lernlaterne
                        </a>
                    </div>
                    <div className="flex gap-4 items-baseline">
                        <span className="font-medium text-gray-500 min-w-[100px]">Phone</span>
                        <a href="tel:+4916095521364" className="text-[#007bff] font-bold hover:underline">
                            +49 160 95521364
                        </a>
                    </div>
                </div>
            </div>
        </main>
    );
}

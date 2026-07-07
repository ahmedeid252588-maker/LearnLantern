import React from 'react';

export default function Impressum() {
    return (
        <main className="max-w-4xl mx-auto px-4 py-20 font-sans text-gray-900 leading-relaxed">
            <div className="text-center space-y-12">
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-16">Legal Disclosure</h1>
                
                <section className="space-y-2 text-lg text-gray-700">
                    <p>Dominik Hlusiak</p>
                    <p>c/o Sternin</p>
                    <p>Fritz-Siemon-Straße 11</p>
                    <p className="pb-4">04347 Leipzig</p>
                    <p>Phone: +49 (0) 16095521364</p>
                    <p>Fax: +49 (0) 32123883686</p>
                    <p className="pt-4">VAT ID No: DE296575496</p>
                </section>

                <section className="space-y-6 pt-12">
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
                        Responsible for content according to §22 Para. 2 RStV:
                    </h2>
                    <div className="space-y-2 text-lg text-gray-700">
                        <p>Dominik Hlusiak</p>
                        <p>c/o Sternin</p>
                        <p>Fritz-Siemon-Straße 11</p>
                        <p>04347 Leipzig</p>
                    </div>
                </section>
            </div>
        </main>
    );
}

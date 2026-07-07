import React from 'react';

export default function Disclaimer() {
    return (
        <main className="max-w-4xl mx-auto px-4 py-20 font-sans text-gray-900 leading-relaxed">
            <div className="text-center space-y-8 mb-16">
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Disclaimer</h1>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Privacy Policy</h2>
            </div>

            <div className="space-y-12 text-lg text-gray-700">
                <section className="space-y-6">
                    <h3 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-2">General</h3>
                    <p>
                        The use of our website is generally possible without providing personal data. Insofar as personal data (for example name, address or e-mail addresses) is collected on our pages, this is always done on a voluntary basis as far as possible. This data will not be passed on to third parties without your express consent.
                    </p>
                    <p>
                        We point out that data transmission on the Internet (e.g. when communicating by e-mail) can have security gaps. A complete protection of data against access by third parties is not possible.
                    </p>
                    <p>
                        The use of contact data published within the scope of the imprint obligation by third parties for sending unsolicited advertising and information materials is hereby expressly prohibited. The operators of the pages expressly reserve the right to take legal action in the event of the unsolicited sending of advertising information, such as spam emails.
                    </p>
                </section>

                <section className="space-y-6">
                    <h3 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-2">Online Appointment Booking with Appointy</h3>
                    <p>
                        Personal data is collected and processed within the framework of online appointment booking on behalf of Appointy Software Inc. Their data protection regulations apply:
                    </p>
                    <a href="https://www.appointy.com/privacy-policy/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">
                        Appointy Privacy Policy →
                    </a>
                </section>
            </div>
        </main>
    );
}

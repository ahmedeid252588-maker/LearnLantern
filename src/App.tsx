import React, { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import Geschichten from './components/Geschichten';
import InteractiveStoryDetail from './components/InteractiveStoryDetail';
import InteractiveStoryOverview from './components/InteractiveStoryOverview';
import Dialoge from './components/Dialoge';
import DialogueDetail from './components/DialogueDetail';
import CharacterDetail from './components/CharacterDetail';
import Home from './components/Home';
import LearnEnglish from './components/LearnEnglish';
import Blog from './components/Blog';
import BlogPostDetail from './components/BlogPostDetail';
import Kontakt from './components/Kontakt';
import Disclaimer from './components/Disclaimer';
import Impressum from './components/Impressum';

import StoryNewNeighbor from './components/StoryNewNeighbor';
import StoryAdam from './components/StoryAdam';

function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.2 }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/learn-english" element={<LearnEnglish />} />
          <Route path="/stories" element={<Geschichten />} />
          <Route path="/stories/a-new-neighbor" element={<StoryNewNeighbor />} />
          <Route path="/stories/my-name-is-adam" element={<StoryAdam />} />
          <Route path="/dialogues" element={<Dialoge />} />
          <Route path="/dialogues/marias-konzert" element={<DialogueDetail />} />
          <Route path="/charakter/:name" element={<CharacterDetail />} />
          <Route path="/interaktive-geschichte" element={<InteractiveStoryDetail />} />
          <Route path="/interaktive-geschichte-overview" element={<InteractiveStoryOverview />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/polite-requests" element={<BlogPostDetail />} />
          <Route path="/kontakt" element={<Kontakt />} />
          <Route path="/disclaimer" element={<Disclaimer />} />
          <Route path="/impressum" element={<Impressum />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <Router>
      <div className="min-h-screen text-gray-800 font-sans bg-white flex flex-col">
        <header className="border-b border-gray-200 sticky top-0 bg-white z-50">
          <nav className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
              <div className="flex items-center gap-4 lg:gap-6">
                  <Link to="/" className="flex items-center gap-2 font-bold text-lg hover:opacity-80 transition-opacity" onClick={() => setIsMenuOpen(false)}>
                      <img src="https://cdn.lernlaterne.de/img/index/favicon.png" alt="LearnLantern Logo" width="30" height="30" />
                      <span className="hidden sm:inline">LearnLantern</span>
                  </Link>
                  <div className="relative group cursor-pointer hidden md:flex items-center gap-1 font-semibold text-gray-700">
                      Learn English <ChevronDown className="w-4 h-4" />
                      <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-200 rounded shadow-lg hidden group-hover:block z-10 animate-in fade-in slide-in-from-top-2">
                          <Link to="/learn-english" className="block px-4 py-2 hover:bg-gray-100 transition-colors">English</Link>
                          <Link to="/learn-english" className="block px-4 py-2 hover:bg-gray-100 transition-colors">Business English</Link>
                      </div>
                  </div>
              </div>

              {/* Desktop Menu */}
              <div className="hidden md:flex gap-6 items-center font-semibold text-gray-700">
                  <Link to="/stories" className="hover:text-blue-600 transition-colors">Stories</Link>
                  <Link to="/dialogues" className="hover:text-blue-600 transition-colors">Dialogues</Link>
                  <div className="relative group cursor-pointer flex items-center gap-1">
                      More <ChevronDown className="w-4 h-4" />
                      <div className="absolute top-full right-0 mt-2 w-48 bg-white border border-gray-200 rounded shadow-lg hidden group-hover:block z-10 animate-in fade-in slide-in-from-top-2">
                          <Link to="/about" className="block px-4 py-2 hover:bg-gray-100 transition-colors">About me</Link>
                          <Link to="/blog" className="block px-4 py-2 hover:bg-gray-100 transition-colors">Blog</Link>
                      </div>
                  </div>
              </div>

              <div className="flex gap-4 items-center">
                  <button className="hidden sm:block border border-gray-300 rounded px-4 py-2 hover:bg-gray-100 transition-colors font-medium focus:outline-none active:scale-95">Login</button>
                  <button 
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors focus:outline-none active:scale-90"
                  >
                    {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                  </button>
              </div>
          </nav>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="md:hidden border-t border-gray-100 overflow-hidden bg-white"
              >
                <div className="py-4 px-4 space-y-4">
                  <Link to="/learn-english" className="block font-semibold py-2" onClick={() => setIsMenuOpen(false)}>Learn English</Link>
                  <Link to="/stories" className="block font-semibold py-2" onClick={() => setIsMenuOpen(false)}>Stories</Link>
                  <Link to="/dialogues" className="block font-semibold py-2" onClick={() => setIsMenuOpen(false)}>Dialogues</Link>
                  <Link to="/blog" className="block font-semibold py-2" onClick={() => setIsMenuOpen(false)}>Blog</Link>
                  <div className="pt-4 border-t border-gray-100">
                    <button className="w-full bg-[#007bff] text-white py-3 rounded-lg font-bold shadow-md active:scale-[0.98]">Login</button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        <main className="flex-grow">
          <AnimatedRoutes />
        </main>

        <footer className="bg-white py-16 font-sans">
          <div className="max-w-2xl mx-auto px-4 text-center space-y-6">
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-gray-900">LearnLantern is growing. With you.</h2>
              <p className="text-gray-600">Do you want an email when there are new stories or dialogues? Then subscribe to the newsletter!</p>
            </div>
            
            <svg className="newsletter-picture w-24 h-24 mx-auto" id="SvgjsSvg1006" width="100" height="100" viewBox="0 0 134.99 145.45"><g data-name="Layer 2" fill="#000000"><g data-name="Layer 1" fill="#000000"><polyline fill="#eea71e" points="85.13 14.66 67.59 1.2 50.04 14.66"></polyline><path fill="#eea71e" d="M134.21,56.42v73.11a13.37,13.37,0,0,1-13.38,13.37H15.16A13.36,13.36,0,0,1,1.81,129.53V56.42A12.25,12.25,0,0,1,6.6,47.2L67.59,98l60.56-51.1C130.6,49.28,134.21,52.71,134.21,56.42Z"></path><path fill="#eea71e" d="M133.6,117.31v12.85a13.36,13.36,0,0,1-13.38,13.36H14.54a13.3,13.3,0,0,1-12.49-8.7,10.08,10.08,0,0,1-.48-1.56c12-3.83,35.25-9.78,61.77-8.68.54,0,1.08,0,1.64.07C91.39,126,116.45,122.26,133.6,117.31Z"></path><path fill="#eea71e" d="M134.77,97v33.69a13.19,13.19,0,0,1-4.12,9.63,13.2,13.2,0,0,0,3.52-9V118.44c-17.16,5-42.21,8.69-68.62,7.34-.56,0-1.1-.06-1.64-.06-26-1.08-48.86,4.62-61,8.45a12.75,12.75,0,0,1-.48-3.5V119.4a116,116,0,0,1,11.89-5,80.9,80.9,0,0,1,14.11-3.85c22.3-3.69,46,5.41,67.39-2,4.84-1.68,9.36-4.17,14.09-6.16A71.07,71.07,0,0,1,134.77,97Z" opacity=".35"></path><path fill="#000201" d="M99 40.29H55.52a1.13 1.13 0 110-2.25H99a1.13 1.13 0 110 2.25zM50 40.29H38.16a1.13 1.13 0 110-2.25H50a1.13 1.13 0 110 2.25zM75.07 50.71H38.16a1.13 1.13 0 110-2.26H75.07a1.13 1.13 0 010 2.26zM58 61.13H38.16a1.13 1.13 0 110-2.26H58a1.13 1.13 0 110 2.26zM116.52 80a.72.72 0 01-.29-.06.74.74 0 01-.41-1v0l4.1-9.71a.76.76 0 011.39.59l-4.11 9.7A.73.73 0 01116.52 80zM122 75.32a.72.72 0 01-.29-.06.74.74 0 01-.41-1v0l2.2-5.2a.75.75 0 011-.4.74.74 0 01.4 1l-2.2 5.19A.73.73 0 01122 75.32z"></path><path fill="#000201" d="M120.42,145.45H14.75A14.58,14.58,0,0,1,.19,130.88V116.22a1.2,1.2,0,0,1,2.4,0v14.66a12.18,12.18,0,0,0,12.16,12.17H120.42a12.18,12.18,0,0,0,12.16-12.17V57.77a12.08,12.08,0,0,0-11.06-12.11h-2.13a1.2,1.2,0,0,1,0-2.4h2.23A14.5,14.5,0,0,1,135,57.77v73.11A14.59,14.59,0,0,1,120.42,145.45Z"></path><path fill="#000201" d="M6.26 140.14A1.2 1.2 0 015.51 138l43.91-35.31a1.2 1.2 0 011.51 1.87L7 139.88A1.22 1.22 0 016.26 140.14zM128.92 140.14a1.25 1.25 0 01-.76-.26L84.25 104.56a1.2 1.2 0 111.5-1.87L129.67 138a1.21 1.21 0 01.18 1.69A1.18 1.18 0 01128.92 140.14zM16.28 56.21a1.2 1.2 0 01-1.2-1.2V35.3a1.2 1.2 0 012.4 0V55A1.19 1.19 0 0116.28 56.21zM118.89 56.21a1.2 1.2 0 01-1.2-1.2V27.86A11.92 11.92 0 00105.78 16H29.39A11.93 11.93 0 0017.48 27.86a1.2 1.2 0 11-2.4 0A14.33 14.33 0 0129.39 13.55h76.39a14.33 14.33 0 0114.31 14.31V55A1.2 1.2 0 01118.89 56.21z"></path><path fill="#000201" d="M50,15.86a1.2,1.2,0,0,1-.73-2.15L66.86.25a1.2,1.2,0,0,1,1.68.22,1.22,1.22,0,0,1-.22,1.69L50.77,15.61A1.15,1.15,0,0,1,50,15.86Z"></path><path fill="#000201" d="M85.13,15.86a1.17,1.17,0,0,1-.73-.25L66.86,2.16A1.2,1.2,0,1,1,68.32.25L85.86,13.71a1.2,1.2,0,0,1-.73,2.15Z"></path><circle cx="68.46" cy="124.18" r="5.7" fill="#eea71e"></circle><circle cx="82.16" cy="119.34" r="2.03" fill="#eea71e"></circle><circle cx="96" cy="125.85" r="4.57" fill="#eea71e"></circle><circle cx="54.91" cy="124.73" r="2.02" fill="#eea71e"></circle><circle cx="57.44" cy="119.83" r="2.52" fill="#eea71e"></circle><path fill="#ffffff" d="M10.35,85.53a1,1,0,0,1-.95-1v-11a1,1,0,1,1,1.9,0v11A1,1,0,0,1,10.35,85.53Z"></path><circle cx="10.35" cy="68.44" r="1.66" fill="#ffffff"></circle><path fill="#eea71e" d="M3.34,98.52a2.07,2.07,0,0,1-2.07-2.07V51.18A3.73,3.73,0,0,1,7.4,48.33L62.24,94.58a2.07,2.07,0,1,1-2.67,3.17L5.41,52.08V96.45A2.06,2.06,0,0,1,3.34,98.52Z"></path><path fill="#000201" d="M1.39 103.28a1.2 1.2 0 01-1.2-1.2V87.88a1.2 1.2 0 012.4 0v14.2A1.2 1.2 0 011.39 103.28zM1.39 80.88a1.19 1.19 0 01-1.2-1.2V56.14c0-7.86 8-13.85 15.48-14.51a1.2 1.2 0 01.21 2.4c-6.29.55-13.29 5.66-13.29 12.11V79.68A1.2 1.2 0 011.39 80.88z"></path><path fill="#515151" d="M67.93,97.24a1.94,1.94,0,0,1-1.24-.46L18.61,55.65a1.91,1.91,0,1,1,2.48-2.9L67.94,92.82l47.22-40.07a1.91,1.91,0,0,1,2.46,2.91L69.16,96.78A1.9,1.9,0,0,1,67.93,97.24Z" opacity=".45"></path><path fill="#000201" d="M67.87 98.57a8.2 8.2 0 01-5.32-2L6.24 48.54a1.21 1.21 0 01-.13-1.7 1.2 1.2 0 011.69-.13L64.11 94.77a5.78 5.78 0 007.53 0L89.4 79.61a1.2 1.2 0 011.69.13 1.21 1.21 0 01-.13 1.7L73.2 96.6A8.2 8.2 0 0167.87 98.57zM97.6 75.39a1.21 1.21 0 01-.78-2.12L127.37 47.2a1.21 1.21 0 011.7.13 1.19 1.19 0 01-.14 1.69L98.38 75.1A1.2 1.2 0 0197.6 75.39z"></path><circle cx="1.5" cy="108.01" r="1.5" fill="#000201"></circle></g></g></svg>
            
            <form className="space-y-4 max-w-sm mx-auto" onSubmit={(e) => { e.preventDefault(); alert("Subscribed!"); }}>
              <input type="email" placeholder="Email" className="border border-gray-200 p-2.5 rounded-lg w-full focus:ring-2 focus:ring-blue-100 focus:border-blue-400 focus:outline-none transition-all" required />
              <button type="submit" className="w-full bg-[#007bff] text-white px-6 py-2.5 rounded-lg font-bold hover:bg-blue-600 transition-colors">Subscribe to newsletter</button>
              <div className="flex items-start gap-3 text-sm text-gray-500 text-left">
                  <input type="checkbox" id="consent" className="mt-1 w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" required />
                  <label htmlFor="consent" className="cursor-pointer leading-relaxed">I agree that my personal data may be used to receive promotional emails. I know that I can revoke this at any time.</label>
              </div>
            </form>
            
            <p className="text-sm text-gray-500">
              For sending the newsletter, I use rapidmail. By signing up, you agree that the entered data will be transmitted to rapidmail. Please note their <a href="https://www.rapidmail.de/agb" target="_blank" className="text-blue-600 hover:underline">T&C</a> and <Link to="/disclaimer" className="text-blue-600 hover:underline">Privacy Policy</Link>.
            </p>
          </div>
        </footer>
        <footer className="bg-white py-10 border-t border-gray-100">
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm text-gray-600 font-medium px-4">
              <Link to="/kontakt" className="hover:text-blue-600 transition-colors">Contact</Link>
              <Link to="/disclaimer" className="hover:text-blue-600 transition-colors">Disclaimer</Link>
              <Link to="/impressum" className="hover:text-blue-600 transition-colors">Legal Disclosure</Link>
              <Link to="/blog" className="hover:text-blue-600 transition-colors">Blog</Link>
            </div>
        </footer>
      </div>
    </Router>
  );
}

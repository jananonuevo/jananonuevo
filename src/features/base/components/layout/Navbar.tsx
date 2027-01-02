import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const NAV_LINKS = [
    { href: '#', label: 'Home', id: 'home' },
    { href: '#about', label: 'About', id: 'about' },
    { href: '#techstack', label: 'Stack', id: 'techstack' },
    { href: '#projects', label: 'Projects', id: 'projects' },
    { href: '#posts', label: 'Posts', id: 'posts' },
];

function Navbar() {
    const [isVisible, setIsVisible] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > window.innerHeight * 0.5) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
                setIsMobileMenuOpen(false);
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const sectionIds = ['about', 'techstack', 'projects', 'posts'];
        const sections = sectionIds
            .map((id) => document.getElementById(id))
            .filter((el): el is HTMLElement => el !== null);

        if (sections.length === 0) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

                if (visible.length > 0) {
                    setActiveSection(visible[0].target.id);
                } else if (window.scrollY < window.innerHeight * 0.6) {
                    setActiveSection('home');
                }
            },
            { rootMargin: '-30% 0px -50% 0px', threshold: [0.1, 0.3, 0.5] }
        );

        sections.forEach((section) => observer.observe(section));
        return () => observer.disconnect();
    }, []);

    const closeMobileMenu = () => setIsMobileMenuOpen(false);

    return (
        <nav
            className={`bg-gray-900/90 backdrop-blur-md border-b border-white/10 fixed w-full top-0 z-50 shadow-sm transition-transform duration-300 ${
                isVisible ? 'translate-y-0' : '-translate-y-full'
            }`}
        >
            <div className="max-w-7xl flex flex-wrap items-center justify-between mx-auto py-4 px-6 md:px-10">
                <a
                    href="#"
                    onClick={closeMobileMenu}
                    className="flex items-center space-x-3 rtl:space-x-reverse"
                >
                    <span className="self-center text-xl font-bold tracking-tight whitespace-nowrap text-white">
                        Jan Añonuevo
                    </span>
                </a>

                <button
                    type="button"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-300 rounded-lg md:hidden hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-gray-600 cursor-pointer transition-colors"
                    aria-controls="navbar-default"
                    aria-expanded={isMobileMenuOpen}
                    aria-label="Toggle navigation menu"
                >
                    <span className="sr-only">Open main menu</span>
                    {isMobileMenuOpen ? (
                        <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    ) : (
                        <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 1h15M1 7h15M1 13h15" />
                        </svg>
                    )}
                </button>

                {/* Desktop Menu */}
                <ul className="hidden md:flex font-medium flex-row items-center space-x-8 text-sm">
                    {NAV_LINKS.map((link) => {
                        const isActive = activeSection === link.id;
                        return (
                            <li key={link.id}>
                                <a
                                    href={link.href}
                                    className={`relative py-1 transition-colors duration-200 ${
                                        isActive ? 'text-white' : 'text-gray-400 hover:text-white'
                                    }`}
                                >
                                    {link.label}
                                    {isActive && (
                                        <motion.span
                                            layoutId="navbar-active-indicator"
                                            className="absolute left-0 right-0 -bottom-1 h-0.5 bg-white rounded-full"
                                            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                                        />
                                    )}
                                </a>
                            </li>
                        );
                    })}
                </ul>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        id="navbar-default"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2, ease: 'easeInOut' }}
                        className="md:hidden overflow-hidden border-t border-white/10"
                    >
                        <ul className="font-medium flex flex-col px-6 py-3 space-y-1 text-sm">
                            {NAV_LINKS.map((link) => {
                                const isActive = activeSection === link.id;
                                return (
                                    <li key={link.id}>
                                        <a
                                            href={link.href}
                                            onClick={closeMobileMenu}
                                            className={`block py-2.5 px-3 rounded-lg transition-colors ${
                                                isActive
                                                    ? 'bg-white/10 text-white'
                                                    : 'text-gray-300 hover:bg-white/5 hover:text-white'
                                            }`}
                                        >
                                            {link.label}
                                        </a>
                                    </li>
                                );
                            })}
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}

export default Navbar;
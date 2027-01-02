import { motion } from 'framer-motion';
import { linkedInPosts } from '../constants/postsData';
import { Button } from '../../base/components/ui/Button';

export function LinkedInSection() {
    return (
        <section id="posts" className="scroll-mt-20 py-24 md:py-32 bg-white border-t border-gray-100">
            <div className="max-w-7xl mx-auto px-6 md:px-10">
                <div className="text-center mb-14 md:mb-16">
                    <span className="text-xs font-semibold uppercase tracking-widest text-gray-500">
                        Updates &amp; Highlights
                    </span>
                    <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight text-primary-text">
                        LinkedIn Posts
                    </h2>
                    <p className="mt-3 text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
                        Highlights, speaking engagements, and updates from my professional journey.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
                    {linkedInPosts.map((post, index) => (
                        <motion.div
                            key={post.id}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="w-full flex flex-col justify-between bg-white rounded-2xl p-5 sm:p-7 border border-gray-200 shadow-xs hover:shadow-lg hover:border-gray-300 transition-all duration-300"
                        >
                            {/* Card Header */}
                            <div className="w-full flex items-center gap-3 pb-4 border-b border-gray-100">
                                <div className="w-10 h-10 rounded-xl bg-[#0a66c2]/10 text-[#0a66c2] flex items-center justify-center shrink-0">
                                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                                    </svg>
                                </div>
                                <div className="min-w-0 flex-1">
                                    <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 block mb-0.5">
                                        LinkedIn Post
                                    </span>
                                    <h3 className="text-base sm:text-lg font-bold text-primary-text leading-snug break-words" title={post.title}>
                                        {post.title}
                                    </h3>
                                </div>
                            </div>

                            {/* Card Body: Centered Embed Frame */}
                            <div className="w-full flex-1 flex justify-center items-center my-6">
                                <div className="w-full max-w-[504px] overflow-hidden rounded-xl border border-gray-200 bg-gray-50 flex justify-center">
                                    <iframe
                                        src={post.embedUrl}
                                        height="552"
                                        width="504"
                                        frameBorder="0"
                                        allowFullScreen={true}
                                        title={post.title}
                                        className="w-full max-w-full rounded-xl"
                                    ></iframe>
                                </div>
                            </div>

                            {/* Card Footer: Single clean CTA */}
                            <div className="w-full pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                                <span className="text-xs sm:text-sm text-gray-500">
                                    View full post and interactions on LinkedIn
                                </span>
                                <a
                                    href={post.postUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full sm:w-auto"
                                >
                                    <Button
                                        variant="primary"
                                        className="w-full sm:w-auto gap-2"
                                    >
                                        <span>View on LinkedIn</span>
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                        </svg>
                                    </Button>
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {linkedInPosts.length === 0 && (
                    <div className="text-center text-gray-500 mt-12">
                        No posts available at the moment.
                    </div>
                )}
            </div>
        </section>
    );
}

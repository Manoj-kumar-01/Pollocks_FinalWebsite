"use client";

import { useRef } from "react";

export default function Testimonials() {
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollContainerRef.current) {
            const scrollAmount = 400; // Approximation of video card width + gap
            const currentScroll = scrollContainerRef.current.scrollLeft;
            scrollContainerRef.current.scrollTo({
                left: direction === 'left' ? currentScroll - scrollAmount : currentScroll + scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    const videoUrls = [
        "https://video.wixstatic.com/video/2139b1_61f9f4e606a443f5aee05885fe863bf1/1080p/mp4/file.mp4",
        "https://video.wixstatic.com/video/2139b1_fd21272061a54d0780572fda61f21775/1080p/mp4/file.mp4",
        "https://video.wixstatic.com/video/2139b1_d91cf1898f8b462a88daaa8cc9a89571/1080p/mp4/file.mp4",
        "https://video.wixstatic.com/video/2139b1_7c5ddd9ab43c414fa1db587b1bfca39f/1080p/mp4/file.mp4",
        "https://video.wixstatic.com/video/2139b1_1f01085b2efd4fc293d0790fd48e4c0c/1080p/mp4/file.mp4",
        "https://video.wixstatic.com/video/2139b1_8166766cfcb648d3a5e4465b93a12e39/1080p/mp4/file.mp4",
        "https://video.wixstatic.com/video/2139b1_b06675fe64bf40ab88840e81fb9a7844/1080p/mp4/file.mp4",
        "https://video.wixstatic.com/video/2139b1_d5559d40d5e043df9791cc7d0fac7ad3/1080p/mp4/file.mp4",
        "https://video.wixstatic.com/video/2139b1_1992fc3e561a4eadbedd891cd5ab0097/1080p/mp4/file.mp4",
        "https://video.wixstatic.com/video/2139b1_c14aaae38a574b9eb9ab66827ca4f2ee/1080p/mp4/file.mp4"
    ];

    return (
        <section className="py-16 md:py-24 lg:py-32 paper-texture relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 lg:px-24 mb-16">
                <div className="flex flex-col md:flex-row justify-between items-baseline gap-8">
                    <div>
                        <h2 className="text-slate-900 text-4xl md:text-5xl font-black tracking-tight font-display mb-4">
                            Voices of Our{" "}
                            <span className="font-hand text-primary italic">Community</span>
                        </h2>
                        <p className="text-slate-500 font-body text-xl max-w-xl">
                            Hear directly from the parents who have partnered with us on their children&apos;s educational journeys.
                        </p>
                    </div>
                    <div className="hidden md:flex gap-4">
                        <button
                            onClick={() => scroll('left')}
                            className="w-12 h-12 flex items-center justify-center sketch-border border-sky-200 text-sky-400 hover:text-primary hover:border-primary cursor-pointer transition-colors bg-white focus:outline-none"
                            aria-label="Scroll left"
                        >
                            <span className="material-symbols-outlined">arrow_back</span>
                        </button>
                        <button
                            onClick={() => scroll('right')}
                            className="w-12 h-12 flex items-center justify-center sketch-border bg-primary text-white hover:bg-primary-dark cursor-pointer transition-colors shadow-lg shadow-primary/30 focus:outline-none"
                            aria-label="Scroll right"
                        >
                            <span className="material-symbols-outlined">arrow_forward</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Horizontal Scroll Container */}
            <div
                ref={scrollContainerRef}
                className="flex overflow-x-auto gap-8 px-4 lg:px-24 snap-x snap-mandatory pb-12 pt-4 hidden-scrollbar scroll-smooth"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
                {videoUrls.map((url, i) => (
                    <div
                        key={i}
                        className="min-w-[300px] md:min-w-[360px] max-w-[360px] glossy-card p-4 snap-center group hover:-translate-y-2 transition-transform duration-500 relative flex flex-col"
                    >
                        <div className="w-full aspect-[4/5] rounded-xl overflow-hidden bg-slate-100 sketch-border flex-grow relative">
                            <video
                                src={url}
                                className="w-full h-full object-cover"
                                controls
                                preload="metadata"
                                playsInline
                            >
                                Your browser does not support the video tag.
                            </video>
                        </div>
                    </div>
                ))}
            </div>

            {/* Embedded CSS to hide scrollbar explicitly for this container if needed */}
            <style dangerouslySetInnerHTML={{
                __html: `
                .hidden-scrollbar::-webkit-scrollbar {
                    display: none;
                }
            `}} />
        </section>
    );
}

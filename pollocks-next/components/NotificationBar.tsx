"use client";

import { useState } from "react";

export default function NotificationBar() {
    const [visible, setVisible] = useState(true);

    if (!visible) return null;

    return (
        <div className="alert-sub-bar relative overflow-hidden">
            <style dangerouslySetInnerHTML={{
                __html: `
                @media (max-width: 767px) {
                    .mobile-marquee-container {
                        width: 100%;
                        overflow: hidden;
                        white-space: nowrap;
                        display: flex;
                        align-items: center;
                    }
                    .mobile-marquee-content {
                        display: inline-flex;
                        align-items: center;
                        animation: marquee 12s linear infinite;
                        padding-left: 100vw;
                    }
                    @keyframes marquee {
                        0% { transform: translate3d(0, 0, 0); }
                        100% { transform: translate3d(-100%, 0, 0); }
                    }
                }
            `}} />
            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-10 mx-auto w-full md:w-auto text-center md:text-left mobile-marquee-container">
                <div className="flex items-center gap-3 group cursor-pointer mobile-marquee-content">
                    <span className="notification-pill group-hover:bg-primary group-hover:text-white transition-all duration-300 whitespace-nowrap">
                        <span className="material-symbols-outlined text-[12px]">
                            campaign
                        </span>
                        Application Openings
                    </span>
                    <p className="text-[12px] font-medium text-slate-500 tracking-wide text-center md:text-left leading-relaxed whitespace-nowrap">
                        Spring 2026 Admissions now live for{" "}
                        <span className="text-primary font-bold">
                            Early Years &amp; Secondary
                        </span>
                    </p>
                </div>
                <div className="h-3 w-[1px] bg-sky-200 hidden md:block opacity-40"></div>
                {/* Upcoming Deadlines (Hidden on mobile) */}
                <div className="hidden md:flex items-center gap-3 group cursor-pointer">
                    <span className="notification-pill border-sky-200 group-hover:bg-primary group-hover:text-white transition-all duration-300 whitespace-nowrap">
                        <span className="material-symbols-outlined text-[12px]">
                            timer
                        </span>
                        Upcoming Deadlines
                    </span>
                    <p className="text-[12px] font-medium text-slate-500 tracking-wide text-center md:text-left leading-relaxed whitespace-nowrap">
                        Scholarship applications close{" "}
                        <span className="text-primary font-black underline decoration-sky-300/60 decoration-wavy underline-offset-2">
                            November 15th
                        </span>
                    </p>
                </div>
            </div>
            <button
                onClick={() => setVisible(false)}
                className="absolute right-8 text-slate-300 hover:text-primary transition-colors"
            >
                <span className="material-symbols-outlined text-xs">close</span>
            </button>
        </div>
    );
}

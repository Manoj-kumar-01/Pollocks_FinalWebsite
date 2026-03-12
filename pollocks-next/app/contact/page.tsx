"use client";

import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactPage() {
    return (
        <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden">
            <Navbar currentPage="contact" />

            <main className="flex-1 pt-48 md:pt-64 paper-texture relative overflow-hidden">
                {/* Hero Section */}
                <section className="px-4 md:px-8 lg:px-24 mb-16 relative z-10">
                    <div className="max-w-7xl mx-auto text-center">
                        <span className="text-primary font-hand text-3xl mb-4 block">Get in Touch</span>
                        <h1 className="text-slate-900 text-5xl md:text-7xl font-black tracking-tight font-display mb-8">
                            Reach out to <span className="hand-scribble italic text-primary">Pollocks</span>
                        </h1>
                        <p className="text-slate-600 text-xl font-body max-w-2xl mx-auto leading-relaxed">
                            Whether you're a prospective parent, a community member, or an alum, we'd love to hear from you.
                            Our admissions and administrative teams are here to help.
                        </p>
                    </div>
                </section>

                {/* Contact Info & Form */}
                <section className="px-4 md:px-8 lg:px-24 mb-24 relative z-10">
                    <div className="max-w-6xl mx-auto">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

                            {/* Left Column - Contact Details */}
                            <div className="space-y-12">
                                <div className="glossy-card p-8 sketch-border hover:-translate-y-1 transition-transform group">
                                    <h3 className="text-2xl font-black font-display text-slate-900 mb-6 flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-sky-50 flex items-center justify-center sketch-border-subtle text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                                            <span className="material-symbols-outlined">location_on</span>
                                        </div>
                                        Visit Us
                                    </h3>
                                    <div className="space-y-2 text-slate-600 font-body text-lg">
                                        <p className="font-bold text-slate-800">Pollocks School Campus</p>
                                        <p>Dwarakanagar,</p>
                                        <p>Visakhapatnam, Andhra Pradesh 530016</p>
                                        <p>India</p>
                                    </div>
                                    <div className="mt-8 pt-6 border-t border-sky-100 flex gap-4">
                                        <a href="#" className="flex-1 text-center py-2.5 bg-slate-50 hover:bg-sky-50 text-primary font-bold font-body text-sm tracking-wider rounded-lg transition-colors border border-sky-100">VIEW MAP</a>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="glossy-card p-6 sketch-border-subtle hover:-translate-y-1 transition-transform group flex flex-col items-center text-center">
                                        <div className="w-12 h-12 rounded-full mb-4 bg-sky-50 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                            <span className="material-symbols-outlined text-2xl">call</span>
                                        </div>
                                        <h4 className="font-display font-black text-slate-900 mb-2">Call Us</h4>
                                        <p className="text-slate-600 font-body hover:text-primary transition-colors cursor-pointer">+91 93914 01900</p>
                                    </div>
                                    <div className="glossy-card p-6 sketch-border-subtle hover:-translate-y-1 transition-transform group flex flex-col items-center text-center">
                                        <div className="w-12 h-12 rounded-full mb-4 bg-sky-50 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                            <span className="material-symbols-outlined text-2xl">mail</span>
                                        </div>
                                        <h4 className="font-display font-black text-slate-900 mb-2">Email Us</h4>
                                        <p className="text-slate-600 font-body hover:text-primary transition-colors cursor-pointer">info@pollocks.in</p>
                                    </div>
                                </div>
                            </div>

                            {/* Right Column - Form */}
                            <div className="glossy-card p-8 md:p-10 relative overflow-hidden sketch-border border-primary/20">
                                {/* Decorative elements inside form card */}
                                <div className="absolute top-0 right-0 w-32 h-32 bg-sky-100/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                                <div className="absolute bottom-0 left-0 w-40 h-40 bg-primary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

                                <h3 className="text-3xl font-black font-display text-slate-900 mb-2 relative z-10">Send a Message</h3>
                                <p className="text-slate-500 font-body mb-8 relative z-10">Fill out the form below and our team will get back to you within 24 hours.</p>

                                <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold font-display uppercase tracking-widest text-slate-500 ml-1">First Name</label>
                                            <input type="text" className="w-full bg-white/60 border border-slate-200 outline-none focus:border-primary focus:ring-1 focus:ring-primary px-4 py-3 rounded-xl transition-all font-body text-slate-800 placeholder:text-slate-400" placeholder="John" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold font-display uppercase tracking-widest text-slate-500 ml-1">Last Name</label>
                                            <input type="text" className="w-full bg-white/60 border border-slate-200 outline-none focus:border-primary focus:ring-1 focus:ring-primary px-4 py-3 rounded-xl transition-all font-body text-slate-800 placeholder:text-slate-400" placeholder="Doe" />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-bold font-display uppercase tracking-widest text-slate-500 ml-1">Email Address</label>
                                        <input type="email" className="w-full bg-white/60 border border-slate-200 outline-none focus:border-primary focus:ring-1 focus:ring-primary px-4 py-3 rounded-xl transition-all font-body text-slate-800 placeholder:text-slate-400" placeholder="john@example.com" />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-bold font-display uppercase tracking-widest text-slate-500 ml-1">Inquiry Type</label>
                                        <div className="relative">
                                            <select className="w-full bg-white/60 border border-slate-200 outline-none focus:border-primary focus:ring-1 focus:ring-primary px-4 py-3 rounded-xl transition-all font-body text-slate-800 appearance-none cursor-pointer">
                                                <option>General Inquiry</option>
                                                <option>Admissions</option>
                                                <option>Career Opportunities</option>
                                                <option>Feedback</option>
                                            </select>
                                            <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">expand_more</span>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-bold font-display uppercase tracking-widest text-slate-500 ml-1">Message</label>
                                        <textarea className="w-full bg-white/60 border border-slate-200 outline-none focus:border-primary focus:ring-1 focus:ring-primary px-4 py-3 rounded-xl transition-all font-body text-slate-800 placeholder:text-slate-400 resize-none h-32" placeholder="How can we help you?"></textarea>
                                    </div>

                                    <button className="w-full flex items-center justify-center sketch-border bg-primary text-white py-4 font-black uppercase tracking-[0.2em] hover:bg-primary-dark transition-all rounded-xl shadow-lg shadow-primary/30 group mt-4">
                                        <span className="mr-2 material-symbols-outlined text-[18px] group-hover:scale-110 transition-transform">send</span>
                                        Send Message
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Decorative Background Elements */}
                <div className="absolute top-[20%] right-[-5%] w-[40vw] h-[40vw] max-w-[600px] max-h-[600px] opacity-10 pointer-events-none animate-spin-slow">
                    <Image src="/file.svg" alt="" fill className="object-contain" />
                </div>
            </main>

            <Footer />
        </div>
    );
}

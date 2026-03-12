import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getContent } from "@/lib/data";

export const metadata = {
    title: "Curriculum - Pollocks School",
    description: "A Curriculum for Brilliant Minds - Academic excellence and extra-curricular enrichment.",
};

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default function CurriculumPage() {
    const data = getContent();
    const downloads = data.curriculum.downloads;

    return (
        <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden">
            <Navbar currentPage="curriculum" />

            <main className="flex-1 pt-[180px] md:pt-[140px]">
                {/* Hero */}
                <section className="px-4 md:px-8 lg:px-24 mb-24">
                    <div className="max-w-7xl mx-auto text-center">
                        <span className="text-primary font-hand text-3xl mb-4 block">Academic Life</span>
                        <h1 className="text-slate-900 text-4xl md:text-6xl lg:text-7xl font-black tracking-tight font-display mb-8">
                            A Curriculum for <br />
                            <span className="hand-scribble italic text-primary">Brilliant Minds</span>
                        </h1>
                        <p className="text-slate-600 text-xl font-body max-w-3xl mx-auto leading-relaxed">
                            At Pollocks, we blend rigorous academic standards with creative expression. Our curriculum is
                            designed to spark curiosity, foster critical thinking, and build a foundation for lifelong learning.
                        </p>
                    </div>
                </section>

                {/* Core Subjects */}
                <section className="py-24 px-4 md:px-8 lg:px-24 paper-texture-blue relative">
                    <div className="max-w-7xl mx-auto">
                        <div className="flex items-center gap-4 mb-16">
                            <h2 className="text-slate-900 text-4xl font-black font-display uppercase tracking-tight">Core Subjects</h2>
                            <div className="flex-1 pencil-divider"></div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {[
                                { icon: "biotech", title: "Science & Inquiry", desc: "Exploring the wonders of the physical and biological world through hands-on laboratory discovery.", bgImage: "/science_tb.jpeg" },
                                { icon: "calculate", title: "Mathematics", desc: "Building logical foundations and problem-solving skills that transcend the classroom.", bgImage: "/maths.jpeg", rotate: "-rotate-6" },
                                { icon: "auto_stories", title: "Humanities", desc: "Understanding our global heritage and the stories that shape our modern civilization.", bgImage: "/humanity.jpeg" },
                                { icon: "translate", title: "Linguistics", desc: "Mastering the art of communication across multiple languages and cultures.", bgImage: "/linguist.jpeg", rotate: "-rotate-6" },
                            ].map((subject) => (
                                <div key={subject.title} className="relative p-8 group hover:-translate-y-2 transition-all duration-500 overflow-hidden rounded-[2rem] shadow-lg sketch-border min-h-[300px] flex flex-col justify-end">
                                    <div className="absolute inset-0 z-0">
                                        <Image src={subject.bgImage} alt="" layout="fill" objectFit="cover" className="group-hover:scale-105 transition-transform duration-700" unoptimized />
                                    </div>
                                    <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-white/90 via-white/70 to-transparent backdrop-blur-[2px] z-0 group-hover:from-white/95 transition-colors duration-500"></div>
                                    <div className="relative z-10 pt-16">
                                        <div className={`w-14 h-14 bg-white/80 sketch-border-subtle flex items-center justify-center mb-4 text-primary group-hover:${subject.rotate || "rotate-6"} transition-transform shadow-sm`}>
                                            <span className="material-symbols-outlined text-3xl">{subject.icon}</span>
                                        </div>
                                        <h3 className="text-2xl font-black text-slate-900 mb-2 font-display">{subject.title}</h3>
                                        <p className="text-slate-800 font-body text-base leading-snug font-semibold">{subject.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Extra-Curricular */}
                <section className="py-16 md:py-24 lg:py-32 px-4 md:px-8 lg:px-24 paper-texture relative overflow-hidden">
                    <div className="max-w-7xl mx-auto">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                            <div className="space-y-10">
                                <span className="text-primary font-hand text-3xl">Beyond the Books</span>
                                <h2 className="text-slate-900 text-3xl md:text-5xl font-black tracking-tight font-display leading-tight">
                                    Extra-Curricular <br />Enrichment
                                </h2>
                                <p className="text-slate-600 text-xl font-body leading-relaxed">
                                    Pollocks believes in the holistic development of every child. Our enrichment programs
                                    range from elite competitive sports to sophisticated performing arts, all mentored by
                                    professionals in their respective fields.
                                </p>
                                <div className="space-y-6">
                                    {[
                                        { icon: "palette", title: "Fine Arts & Design", desc: "Professional studio environments for painting, digital arts, and sculpture." },
                                        { icon: "sports_tennis", title: "Elite Athletics", desc: "State-of-the-art facilities for tennis, swimming, and team sports." },
                                        { icon: "theater_comedy", title: "Performing Arts", desc: "World-class theater productions and conservatory-grade music instruction." },
                                    ].map((item) => (
                                        <div key={item.title} className="flex items-start gap-6 group">
                                            <div className="p-3 sketch-border-subtle bg-sky-50 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                                                <span className="material-symbols-outlined">{item.icon}</span>
                                            </div>
                                            <div>
                                                <h4 className="font-display font-bold text-lg text-slate-900">{item.title}</h4>
                                                <p className="font-body text-slate-500">{item.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-6">
                                    <div className="sketch-border overflow-hidden aspect-[3/4] p-2 bg-white rotate-2 hover:rotate-0 transition-transform duration-500">
                                        <Image alt="Art Workshop" className="w-full h-full object-cover sketch-border-subtle" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQqRjQ1wT1n0d1wT9H0t8rNqEqD4D7iC5nE8S8C1wS1rX4tN4dD7tE1d0D4L5w8L1iT8D7n8wE1L8D4C5S8rX4tT1d4iT1n0d1wT9H0t8rNqEqD4D7iC5nE8S8C1wS1rX4tN4dD7tE1d0D4L5w8L1iT8" width={300} height={400} unoptimized />
                                    </div>
                                    <div className="sketch-border overflow-hidden aspect-square p-2 bg-white -rotate-3 hover:rotate-0 transition-transform duration-500">
                                        <Image alt="Tennis Academy" className="w-full h-full object-cover sketch-border-subtle" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDGBIWZVh_oRWzLCWZevZM6UlZ8vgSfiHFMwm-vf0dinWw-v-7yQeAs4tW0LH6P9QBOaHpJNVOkL33FuFk_2nSWs_U_B1kX5X3c0XxzwMjBYKtiassHpJks6x7orc9Q-3HJGT4phIPKpKrtY-4Xyut6JcJeb8aeYcZ2AF92PwtLazCAASAVR8t83wNMIAO-mq6dIGIH3LCJeZi0uFnN6vzJilskDq0oTaKt36c5L_Vkri44RxAi0vnklNKvjqsVoouIe2GjH-8miNFw" width={300} height={300} unoptimized />
                                    </div>
                                </div>
                                <div className="space-y-6 pt-12">
                                    <div className="sketch-border overflow-hidden aspect-square p-2 bg-white -rotate-1 hover:rotate-0 transition-transform duration-500">
                                        <Image alt="Music Hall" className="w-full h-full object-cover sketch-border-subtle" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDGBIWZVh_oRWzLCWZevZM6UlZ8vgSfiHFMwm-vf0dinWw-v-7yQeAs4tW0LH6P9QBOaHpJNVOkL33FuFk_2nSWs_U_B1kX5X3c0XxzwMjBYKtiassHpJks6x7orc9Q-3HJGT4phIPKpKrtY-4Xyut6JcJeb8aeYcZ2AF92PwtLazCAASAVR8t83wNMIAO-mq6dIGIH3LCJeZi0uFnN6vzJilskDq0oTaKt36c5L_Vkri44RxAi0vnklNKvjqsVoouIe2GjH-8miNFw" width={300} height={300} unoptimized />
                                    </div>
                                        <Image alt="STEM Club" className="w-full h-full object-cover sketch-border-subtle" src="/extra-curricular-4.jpg" width={300} height={400} unoptimized />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Learning Journey */}
                <section className="py-24 px-4 md:px-8 lg:px-24 paper-texture-blue">
                    <div className="max-w-5xl mx-auto">
                        <div className="text-center mb-20">
                            <h2 className="text-4xl font-black font-display text-slate-900 mb-4">The Learning Journey</h2>
                            <div className="w-40 h-1 bg-primary/20 mx-auto pencil-divider"></div>
                        </div>
                        <div className="space-y-16">
                            {[
                                { stage: "Early Years", ages: "Ages 3 - 6", desc: "Focus on sensory exploration, social-emotional development, and the joy of discovery through play-based learning and literacy." },
                                { stage: "Primary School", ages: "Ages 7 - 11", desc: "Developing core academic competencies in STEM and Humanities while fostering independent research skills and creative writing." },
                                { stage: "Secondary Level", ages: "Ages 12 - 18", desc: "Rigorous college-preparatory coursework, specialized electives, and leadership development preparing students for the global stage." },
                            ].map((level) => (
                                <div key={level.stage} className="flex flex-col md:flex-row gap-12 items-center">
                                    <div className="w-full md:w-1/3 text-center md:text-right">
                                        <span className="font-hand text-primary text-4xl block mb-2">{level.stage}</span>
                                        <h4 className="font-display font-black text-xl text-slate-800 uppercase tracking-widest">{level.ages}</h4>
                                    </div>
                                    <div className="hidden md:block w-px h-24 bg-sky-200 relative">
                                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-primary sketch-border-subtle"></div>
                                    </div>
                                    <div className="w-full md:w-2/3 bg-white/60 p-8 sketch-border-subtle hover:bg-white transition-colors">
                                        <p className="font-body text-xl text-slate-600">{level.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Downloads Section */}
                <section className="py-24 px-4 md:px-8 lg:px-24 paper-texture relative overflow-hidden">
                    <div className="max-w-6xl mx-auto">
                        <div className="flex items-center gap-4 mb-16">
                            <h2 className="text-slate-900 text-4xl md:text-5xl font-black font-display tracking-tight uppercase">Downloads</h2>
                            <div className="flex-1 pencil-divider"></div>
                        </div>
                        <div className="flex flex-col gap-6">
                            {downloads.map((doc, idx) => (
                                <div key={idx} className="glossy-card p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:-translate-y-1 transition-all duration-300">
                                    <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-12 w-full md:w-auto flex-1">
                                        <div className="flex items-center gap-3 md:min-w-[150px]">
                                            <div className="w-10 h-10 rounded-full bg-sky-50 flex items-center justify-center sketch-border-subtle text-primary">
                                                <span className="material-symbols-outlined text-[20px]">schedule</span>
                                            </div>
                                            <span className="text-slate-600 font-body text-[14px] md:text-[15px] font-medium">{doc.date}</span>
                                        </div>
                                        <div className="md:w-[220px] lg:w-[280px]">
                                            <h4 className="text-slate-900 font-black font-display text-[16px] md:text-[18px] tracking-wide">{doc.title}</h4>
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-slate-500 font-body text-[14px] md:text-[15px]">{doc.desc}</p>
                                        </div>
                                    </div>
                                    <div className="w-full md:w-auto flex justify-start md:justify-end mt-2 md:mt-0">
                                        <a
                                            href={doc.file}
                                            download
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center justify-center px-8 py-3 sketch-border border-primary text-primary hover:bg-primary hover:text-white rounded-full font-body text-xs md:text-sm font-bold tracking-widest transition-all shadow-sm group"
                                        >
                                            <span className="mr-2 material-symbols-outlined text-[16px] group-hover:-translate-y-1 transition-transform">download</span>
                                            DOWNLOAD
                                        </a>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}

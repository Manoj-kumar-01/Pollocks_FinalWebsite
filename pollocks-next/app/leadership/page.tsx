import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
    title: "Leadership - Pollocks School",
    description: "Meet the visionary leaders behind Pollocks International School.",
};

export default function LeadershipPage() {
    const leadershipTeam = [
        {
            name: "Mrs. Vijayalakshmi Chitra",
            title: "Founder",
            image: "/founder_new.jpeg",
            bio: "Mrs. Vijayalakshmi Chitra, A value of legacy, Pollocks indebted to her vision that led to the inception of the School in 1966, She had contributed to the leadership and vision of the Schools since then.",
            quote: "We challenge our students to celebrate the rich tradition of Pollocks, set by Mrs. Vijayalakshmi Chitra, our Founder to affirm the continuing values stated within our mission, and to seek an educated future armed with that tradition and the values set by her.",
            highlights: ["Founded Pollocks in 1966", "Legacy of Value", "Visionary Leader"]
        },
        {
            name: "Mrs. Rajini Chitra",
            title: "Director / Academics",
            image: "/Academics.jpeg",
            bio: "The ground plus three quadrangle layout of our vivid campus provides the ideal learning environment, where inquiry and curiosity are nurtured with the five senses. The sight, sound, touch smell and feel of everything that is life and world around, for our learners are simulated through creative and constructive learning methodologies. The instructional activities are designed to motivate learners in ‘doing things’ so that their thinking becomes visible to the facilitators. This allows timely feedback which helps every learner construct knowledge in their own style to achieve the learning goals of the curriculum. Over years of such exposure, children grow up to love learning and challenge their own abilities lifelong.",
            quote: "A typical classroom learning experience for learners in our school often revolves around the ‘Why’ of a concept and seldom restricted to the ‘What’.",
            highlights: ["PhD in Education", "Curriculum Innovator", "Advocate for Holistic Learning"]
        },
        {
            name: "Mr. Sandeep Chitra",
            title: "Director / Administration",
            image: "/dir_dean.jpeg",
            bio: "An institution built on the philosophy of “learning to learn happily and mindfully” thrives on the perfect blend of tradition and technology. When the ancient legacy of a two-millennia-old civilization harmonizes with the technological revolution of the 21st century, Pollocks takes shape. We firmly believe that human skills must be harnessed for the betterment of society, not just for employability. Every learning space here is curated to ensure a real-world connection, preparing ecologically sensitive, global citizens ready to tackle the challenges of our future.",
            quote: "Our mission is to develop human minds that will not only lead the world but also impact society in the most positive way.",
            highlights: ["MBA in Institutional Management", "Logistics Expert", "Infrastructure Visionary"]
        }
    ];

    return (
        <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden">
            <Navbar currentPage="leadership" />

            <main className="flex-1 pt-[240px] md:pt-44 pb-24 paper-texture">
                {/* Header Section */}
                <section className="px-4 lg:px-24 mb-20 text-center">
                    <div className="max-w-4xl mx-auto space-y-6">
                        <span className="text-primary font-hand text-3xl block">The Minds Behind Pollocks</span>
                        <h1 className="text-slate-900 text-5xl md:text-7xl font-black font-display leading-tight">
                            Our <span className="hand-scribble italic">Leadership</span>
                        </h1>
                        <p className="text-slate-600 font-body text-2xl max-w-2xl mx-auto italic">
                            &quot;A school is only as strong as the vision that guides it. Meet the individuals
                            crafting the future of education at Pollocks.&quot;
                        </p>
                    </div>
                </section>

                {/* Team Members */}
                <section className="px-4 lg:px-24 max-w-7xl mx-auto space-y-32">
                    {leadershipTeam.map((member, index) => (
                        <div
                            key={member.name}
                            className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-16 lg:gap-24`}
                        >
                            {/* Image Part */}
                            <div className="w-full lg:w-1/2 relative group">
                                <div className={`sketch-border p-4 bg-white shadow-2xl relative z-10 ${index % 2 === 1 ? '-rotate-1' : 'rotate-1'} group-hover:rotate-0 transition-transform duration-500`}>
                                    <Image
                                        src={member.image}
                                        alt={member.name}
                                        width={600}
                                        height={600}
                                        className="w-full aspect-[4/5] object-cover sketch-border-subtle"
                                    />
                                    <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-sky-50 rounded-full flex items-center justify-center sketch-border-subtle opacity-0 group-hover:opacity-100 transition-opacity duration-500 border-2 border-primary/20">
                                        <span className="material-symbols-outlined text-primary text-4xl">verified</span>
                                    </div>
                                </div>
                                {/* Decorative elements */}
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-primary/5 rounded-full blur-3xl -z-10"></div>
                            </div>

                            {/* Info Part */}
                            <div className="w-full lg:w-1/2 space-y-8">
                                <div className="space-y-2">
                                    <h2 className="text-slate-900 text-4xl font-black font-display tracking-tight">
                                        {member.name}
                                    </h2>
                                    <div className="inline-block px-4 py-1.5 bg-sky-50 border border-primary/20 text-primary text-xs font-black uppercase tracking-[0.2em] sketch-border-subtle">
                                        {member.title}
                                    </div>
                                </div>

                                <div className="relative">
                                    <p className="text-slate-700 text-xl leading-relaxed font-body italic border-l-4 border-primary/20 pl-8">
                                        &quot;{member.quote}&quot;
                                    </p>
                                    <span className="material-symbols-outlined absolute -top-4 -left-2 text-primary/10 text-6xl">format_quote</span>
                                </div>

                                <p className="text-slate-600 text-lg leading-relaxed">
                                    {member.bio}
                                </p>

                                <div className="pt-4 flex flex-wrap gap-3">
                                    {member.highlights.map(highlight => (
                                        <span key={highlight} className="px-4 py-2 bg-white sketch-border-subtle text-slate-500 text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
                                            <span className="material-symbols-outlined text-primary text-sm">stars</span>
                                            {highlight}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </section>

                {/* Bottom CTA */}
                <section className="py-32 px-4 text-center overflow-hidden relative">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-primary/20 to-transparent"></div>
                    <h3 className="text-slate-900 text-3xl font-black font-display mb-10">Want to learn more about our community?</h3>
                    <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                        <button className="sketch-border bg-primary text-white px-12 py-4 text-[11px] font-black uppercase tracking-[0.2em] crayon-button">
                            Download Prospectus
                        </button>
                        <button className="sketch-border bg-white text-primary px-12 py-4 text-[11px] font-black uppercase tracking-[0.2em] crayon-button transition-colors hover:bg-sky-50">
                            Visit Our Campus
                        </button>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}

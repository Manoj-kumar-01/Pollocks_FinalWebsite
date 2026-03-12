"use client";

import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function BranchesPage() {
    const branches = [
        { id: 1, name: "Dwarakanagar", location: "Visakhapatnam", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDGBIWZVh_oRWzLCWZevZM6UlZ8vgSfiHFMwm-vf0dinWw-v-7yQeAs4tW0LH6P9QBOaHpJNVOkL33FuFk_2nSWs_U_B1kX5X3c0XxzwMjBYKtiassHpJks6x7orc9Q-3HJGT4phIPKpKrtY-4Xyut6JcJeb8aeYcZ2AF92PwtLazCAASAVR8t83wNMIAO-mq6dIGIH3LCJeZi0uFnN6vzJilskDq0oTaKt36c5L_Vkri44RxAi0vnklNKvjqsVoouIe2GjH-8miNFw" },
        { id: 2, name: "MVP Colony", location: "Visakhapatnam", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDxVeMMcVpJSltSToEuAOS66B5nUxan-U1jJxnDfMkMfWfJqr8d-wKQIFCEaK1rCbihJmd2kgxdzeZpmR8A8if98v5WwySTyqdpmdIgWCWXGfnrjUKQLUFncbsScRvt6sNLzL_4ipE06nVPy4FbfGFABZvAisEA3V3UCsge29Mc9NsfJPXO1jj5I1wp8KvSQxJjR8ZAGPpPkDweX2Lfo6FzVyY_UWrhF1TVE6hL1mc37nPBhL6MRYaropw0iG5QEXxH3p-UBqJ3A4Eo" },
        { id: 3, name: "Madhurwada", location: "Visakhapatnam", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAGGgLrdqZ9yXh1pq1qkSM-CVDo_WjCoynov_AfbcTFK4ZE5CU0A6_SfwIR9Pwd_Bzn4dMJs1XF6DRvQNOPHpsTT-Je_yfDHKFMv3Vzy6PnJU4QRr6IHPWZKZVF2I3a_34PI7Tde6mw3B72X-RZ834gjGKdtCTHImgU1bQRmhscZMBVUex_L-8e-M497txMJ_VjBL3rx5HjKv_Piv6zQJ5JQEPH03GQvhSELaEkMO4yIYXBZ8aIdiCIAy6JVKqScHOjLblbaJ2ciGtQ" },
        { id: 4, name: "MVP Double Road", location: "Visakhapatnam", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDGBIWZVh_oRWzLCWZevZM6UlZ8vgSfiHFMwm-vf0dinWw-v-7yQeAs4tW0LH6P9QBOaHpJNVOkL33FuFk_2nSWs_U_B1kX5X3c0XxzwMjBYKtiassHpJks6x7orc9Q-3HJGT4phIPKpKrtY-4Xyut6JcJeb8aeYcZ2AF92PwtLazCAASAVR8t83wNMIAO-mq6dIGIH3LCJeZi0uFnN6vzJilskDq0oTaKt36c5L_Vkri44RxAi0vnklNKvjqsVoouIe2GjH-8miNFw" },
        { id: 5, name: "Madhuranagar", location: "Visakhapatnam", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDxVeMMcVpJSltSToEuAOS66B5nUxan-U1jJxnDfMkMfWfJqr8d-wKQIFCEaK1rCbihJmd2kgxdzeZpmR8A8if98v5WwySTyqdpmdIgWCWXGfnrjUKQLUFncbsScRvt6sNLzL_4ipE06nVPy4FbfGFABZvAisEA3V3UCsge29Mc9NsfJPXO1jj5I1wp8KvSQxJjR8ZAGPpPkDweX2Lfo6FzVyY_UWrhF1TVE6hL1mc37nPBhL6MRYaropw0iG5QEXxH3p-UBqJ3A4Eo" },
        { id: 6, name: "Rly New Colony", location: "Visakhapatnam", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAGGgLrdqZ9yXh1pq1qkSM-CVDo_WjCoynov_AfbcTFK4ZE5CU0A6_SfwIR9Pwd_Bzn4dMJs1XF6DRvQNOPHpsTT-Je_yfDHKFMv3Vzy6PnJU4QRr6IHPWZKZVF2I3a_34PI7Tde6mw3B72X-RZ834gjGKdtCTHImgU1bQRmhscZMBVUex_L-8e-M497txMJ_VjBL3rx5HjKv_Piv6zQJ5JQEPH03GQvhSELaEkMO4yIYXBZ8aIdiCIAy6JVKqScHOjLblbaJ2ciGtQ" },
    ];

    return (
        <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden">
            <Navbar currentPage="branches" />

            <main className="flex-1 pt-[180px] md:pt-[140px] paper-texture relative overflow-hidden">
                {/* Hero Section */}
                <section className="px-4 md:px-8 lg:px-24 mb-16 relative z-10 text-center">
                    <div className="max-w-7xl mx-auto">
                        <span className="text-primary font-hand text-3xl mb-4 block">Our Presence</span>
                        <h1 className="text-slate-900 text-5xl md:text-7xl font-black tracking-tight font-display mb-8">
                            Explore <span className="hand-scribble italic text-primary">Our Branches</span>
                        </h1>
                        <p className="text-slate-600 text-xl font-body max-w-2xl mx-auto leading-relaxed">
                            With multiple campuses across the region, Pollocks is dedicated to bringing world-class education
                            closer to your community.
                        </p>
                    </div>
                </section>

                {/* Branches Grid */}
                <section className="px-4 md:px-8 lg:px-24 mb-24 relative z-10">
                    <div className="max-w-7xl mx-auto">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                            {branches.map((branch) => (
                                <div key={branch.id} className="glossy-card group overflow-hidden sketch-border hover:-translate-y-2 transition-all duration-500 shadow-xl bg-white">
                                    <div className="relative h-64 overflow-hidden sketch-border-subtle m-4">
                                        <Image
                                            src={branch.image}
                                            alt={branch.name}
                                            fill
                                            className="object-cover group-hover:scale-110 transition-transform duration-700 unoptimized"
                                            unoptimized
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                    </div>
                                    <div className="p-8 text-center">
                                        <h3 className="text-2xl font-black font-display text-slate-900 mb-2 group-hover:text-primary transition-colors">{branch.name}</h3>
                                        <p className="text-slate-500 font-body mb-6 flex items-center justify-center gap-2">
                                            <span className="material-symbols-outlined text-primary text-lg">location_on</span>
                                            {branch.location}
                                        </p>
                                        <button className="w-full py-4 sketch-border-subtle bg-sky-50 text-primary font-black uppercase text-xs tracking-[0.2em] hover:bg-primary hover:text-white transition-all shadow-sm">
                                            View Branch Details
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Decorative Background Elements */}
                <div className="absolute top-[30%] right-[-10%] w-[50vw] h-[50vw] max-w-[800px] max-h-[800px] opacity-10 pointer-events-none animate-spin-slow">
                    <Image src="/file.svg" alt="" fill className="object-contain" />
                </div>
                <div className="absolute bottom-[10%] left-[-10%] w-[40vw] h-[40vw] max-w-[600px] max-h-[600px] opacity-5 pointer-events-none -rotate-12">
                    <Image src="/file.svg" alt="" fill className="object-contain" />
                </div>
            </main>

            <Footer />
        </div>
    );
}

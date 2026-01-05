import NewEntryModal from "../components/NewEntryModal"


const MOCK_BLOGS = [
    {
        id: 1,
        title: "The Neural Interface Revolution",
        author: "Dr. K. Thorne",
        date: "2026.04.12",
        desc: "Exploring the bridge between human consciousness and quantum compute clusters.",
    },
    {
        id: 2,
        title: "Zero-Knowledge Proofs in 2026",
        author: "Cyber_Scribe",
        date: "2026.05.01",
        desc: "How privacy became the primary currency of the decentralized web.",
    },
    {
        id: 3,
        title: "Neon-Drenched Architectures",
        author: "Arch_V0",
        date: "2026.05.15",
        desc: "Designing for high-contrast environments and low-light visual interfaces.",
    },
    {
        id: 4,
        title: "Quantum CSS: Myth or Reality?",
        author: "Style_Hacker",
        date: "2026.06.02",
        desc: "Can we use quantum superposition to render multiple layouts simultaneously?",
    },
    {
        id: 5,
        title: "The End of Traditional Auth",
        author: "Sec_Root",
        date: "2026.06.10",
        desc: "Biometric identity verification in the age of synthetic deepfakes.",
    },
    {
        id: 6,
        title: "Sustainable Server Farms",
        author: "Green_Node",
        date: "2026.06.22",
        desc: "Cooling data centers with deep sea currents and arctic winds.",
    },
]

const Blogs = () => {
    return (
        <div className="min-h-screen bg-black text-white p-6 md:p-12 font-mono">
            <div className="max-w-6xl mx-auto">
                <header className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
                    <div>
                        <a href="/" className="text-cyan-400 text-xs uppercase mb-4 block hover:underline">
                            {"< Return Home"}
                        </a>
                        <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter">
                            Archive <span className="text-cyan-400">_01</span>
                        </h1>
                    </div>
                    <div className="flex flex-col items-end gap-6">
                        <NewEntryModal />
                        <div className="text-[10px] text-zinc-500 uppercase tracking-widest text-right">
                            Total Records: {MOCK_BLOGS.length} <br />
                            Access Level: Level_4
                        </div>
                    </div>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {MOCK_BLOGS.map((blog) => (
                        <a
                            key={blog.id}
                            href={`/blogs/${blog.id}`}
                            className="backdrop-blur-md bg-white/5 border border-white/10 p-6 group hover:border-cyan-400 transition-all duration-300 hover:scale-[1.02]"
                        >
                            <div className="flex justify-between items-start mb-6">
                                <span className="text-[10px] text-cyan-400 uppercase border border-cyan-400/30 px-2 py-0.5">
                                    ID: {blog.id}
                                </span>
                                <span className="text-[10px] text-zinc-500">{blog.date}</span>
                            </div>

                            <h2 className="text-xl font-bold uppercase mb-4 leading-tight group-hover:text-cyan-400 transition-colors">
                                {blog.title}
                            </h2>

                            <p className="text-zinc-400 text-xs leading-relaxed mb-8 line-clamp-3">{blog.desc}</p>

                            <div className="pt-4 border-t border-white/5 flex justify-between items-center text-[10px] uppercase tracking-widest">
                                <span className="text-purple-400">{blog.author}</span>
                                <span className="group-hover:translate-x-1 transition-transform">Read Detail →</span>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Blogs


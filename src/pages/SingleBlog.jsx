import React from 'react'

const SingleBlog = () => {
    return (
        <div className="min-h-screen bg-black text-white p-6 md:p-12 font-mono">
            <div className="max-w-4xl mx-auto">
                <a href="/blogs" className="text-cyan-400 text-xs uppercase mb-8 block hover:underline">
                    {"< Return to Archives"}
                </a>

                <header className="mb-12">
                    <div className="flex items-center gap-4 text-[10px] uppercase tracking-widest text-zinc-500 mb-4">
                        <span>Published // 2026.04.12</span>
                        <span className="text-cyan-400">|</span>
                        <span>Author // Dr. K. Thorne</span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-8 leading-[0.9]">
                        The Neural Interface <br />
                        <span className="text-cyan-400">Revolution</span>
                    </h1>
                    <div className="h-1 w-24 bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
                </header>

                <article className="backdrop-blur-md bg-white/5 border border-white/10 p-8 md:p-12 mb-12">
                    <div className="prose prose-invert max-w-none space-y-6 text-sm md:text-base leading-loose text-zinc-400">
                        <p>
                            In the fast-moving landscape of 2026, the boundary between biological intent and silicon execution has all
                            but vanished. The latest generation of neural a interfaces has achieved a latency threshold of less
                            than 2 milliseconds, rendering the concept of "physical peripherals" obsolete for the elite digital
                            architect.
                        </p>
                        <p className="text-white font-bold">
                            "We are no longer using tools; we are extending our nervous systems into the network."
                        </p>
                        <p>
                            This shift brings about profound implications for how we perceive data. No longer is code a sequence of
                            characters on a flat plane; it has become a spatial construct, navigated with thought and intuition. The
                            "Terminal" is no longer an app, but a state of mind.
                        </p>
                        <p>
                            However, with great bandwidth comes great vulnerability. The emergence of synthetic "thought-worms" that
                            can bypass traditional firewalls by mimicking biological brainwaves is a challenge that security experts
                            are only beginning to address.
                        </p>
                    </div>
                </article>

                <div className="flex flex-wrap gap-4 border-t border-white/10 pt-8">
                    <button className="px-6 py-2 border border-cyan-400 text-cyan-400 text-[10px] font-bold uppercase tracking-widest hover:bg-cyan-400/10 transition-colors">
                        Edit Record
                    </button>
                    <button className="px-6 py-2 border border-red-500 text-red-500 text-[10px] font-bold uppercase tracking-widest hover:bg-red-500/10 transition-colors">
                        Purge File
                    </button>
                    <button className="px-6 py-2 border border-muted text-muted text-[10px] font-bold uppercase tracking-widest ml-auto hover:text-foreground transition-colors">
                        Share a
                    </button>
                </div>
            </div>
        </div>
    )
}

export default SingleBlog

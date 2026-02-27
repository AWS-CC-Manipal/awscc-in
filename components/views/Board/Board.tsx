"use client";
import React from "react";
import { motion } from "framer-motion";
import { LampContainer } from "./lamp";

interface BoardMember {
    name: string;
    role: string;
    desc: string;
    span: string;
}

const BOARD_MEMBERS: BoardMember[] = [
    { name: "President", role: "CLUB LEAD", desc: "Leading the cloud revolution at Manipal.", span: "md:col-span-2 md:row-span-2" },
    { name: "Tech Head", role: "TECHNICAL", desc: "Architecting serverless solutions.", span: "md:col-span-1 md:row-span-1" },
    { name: "Marketing", role: "OUTREACH", desc: "Spreading the word across the globe.", span: "md:col-span-1 md:row-span-2" },
    { name: "Events Head", role: "OPERATIONS", desc: "Managing large scale cloud workshops.", span: "md:col-span-1 md:row-span-1" },
    { name: "Design Head", role: "CREATIVE", desc: "Crafting pixel-perfect cloud identities.", span: "md:col-span-1 md:row-span-1" },
    // The ? Block will be inserted here in the code
    { name: "Finance", role: "TREASURY", desc: "Optimizing cloud costs and budgets.", span: "md:col-span-1 md:row-span-1" },
    { name: "PR Lead", role: "PUBLIC RELATIONS", desc: "Connecting with industry leaders.", span: "md:col-span-2 md:row-span-1" },
    { name: "Dev Lead", role: "DEVELOPMENT", desc: "Full-stack cloud application specialist.", span: "md:col-span-1 md:row-span-2" },
    { name: "Logistics", role: "MANAGEMENT", desc: "Ensuring smooth infrastructure flow.", span: "md:col-span-1 md:row-span-1" },
    { name: "Secretary", role: "ADMIN", desc: "Organizing the backbone of the club.", span: "md:col-span-1 md:row-span-1" },
    { name: "Content", role: "CREATIVE", desc: "Writing the documentation for tomorrow.", span: "md:col-span-1 md:row-span-1" },
];

export function Board() {
    return (
        <section className="relative pb-40 w-full bg-black overflow-hidden">
            <div className="h-[450px] overflow-hidden w-full">
                <LampContainer>
                    <motion.h2
                        initial={{ opacity: 0.5, y: 100 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-white text-center"
                    >
                        The Board
                    </motion.h2>
                </LampContainer>
            </div>

            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[200px] -mt-20">
                {/* Render first 5 members */}
                {BOARD_MEMBERS.slice(0, 5).map((m, i) => <BoardCard key={i} m={m} />)}

                {/* THE CENTERED "?" BLOCK */}
                <div className="md:col-span-1 md:row-span-1 border border-dashed border-zinc-700 bg-zinc-900/50 flex flex-col items-center justify-center group relative overflow-hidden">
                    <span className="text-7xl text-zinc-800 group-hover:text-cyan-500 transition-colors font-light">?</span>
                    <p className="text-zinc-600 font-bold uppercase text-[10px] tracking-widest mt-2">Next Could be You</p>
                    <div className="absolute inset-0 bg-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                </div>

                {/* Render remaining members */}
                {BOARD_MEMBERS.slice(5).map((m, i) => <BoardCard key={i + 5} m={m} />)}
            </div>
        </section>
    );
}

function BoardCard({ m }: { m: BoardMember }) {
    return (
        <motion.div
            whileHover={{ y: -5 }}
            className={`border border-zinc-800 bg-zinc-900 p-6 flex flex-col justify-end group hover:border-cyan-500 transition-all relative overflow-hidden ${m.span}`}
        >
            {/* Background Decorative Text */}
            <span className="absolute top-4 left-4 text-[30px] font-black text-white/5 select-none uppercase italic leading-none pointer-events-none group-hover:text-cyan-500/10 transition-colors">
                {m.role.split(' ')[0]}
            </span>

            <div className="relative z-10">
                <span className="text-cyan-500 font-mono text-[9px] tracking-[0.3em] uppercase mb-1 block">
           {m.role}
                </span>
                <h3 className="text-xl md:text-2xl font-black uppercase leading-tight text-white mb-2">
                    {m.name}
                </h3>

                {/* Description revealed on hover */}
                <p className="text-zinc-500 text-[10px] uppercase tracking-wider leading-relaxed max-h-0 opacity-0 group-hover:max-h-20 group-hover:opacity-100 transition-all duration-500 ease-in-out">
                    {m.desc}
                </p>
            </div>
        </motion.div>
    );
}
export default Board
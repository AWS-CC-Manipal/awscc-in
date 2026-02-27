"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SecondaryNavbar } from "@/components/views/Services/core-header-navbar"; 
import { CpuArchitecture } from "@/components/views/Services/cpu-architecture";

const AWS_SERVICES = [
  { name: "S3", href: "S3", desc: "SIMPLE STORAGE SERVICE: SCALABLE OBJECT STORAGE IN THE CLOUD." },
  { name: "DynamoDB", href: "DynamoDB", desc: "NOSQL DATABASE SERVICE FOR FAST, FLEXIBLE PERFORMANCE." },
  { name: "Lambda", href: "Lambda", desc: "SERVERLESS COMPUTE: RUN CODE WITHOUT MANAGING SERVERS." },
  { name: "EC2", href: "EC2", desc: "RESIZABLE COMPUTE CAPACITY VIA VIRTUAL SERVERS." },
];

export function Services() {
  const [activeTab, setActiveTab] = useState("S3");
  const currentService = AWS_SERVICES.find(s => s.href === activeTab);

  return (
    <section className="max-w-7xl mx-auto py-20 px-6">
      <h2 className="text-zinc-500 font-mono text-[10px] mb-4 tracking-[0.5em] uppercase italic">Services</h2>
      <SecondaryNavbar links={AWS_SERVICES} currentType={activeTab} onTypeChange={setActiveTab} />
      <div className="border-x border-b border-zinc-800 bg-zinc-950/20 h-[500px] flex flex-col items-center justify-center relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div key={activeTab} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="z-10 w-full flex flex-col items-center">
            <div className="w-full max-w-2xl px-10"><CpuArchitecture text={activeTab} /></div>
            <p className="mt-12 font-mono text-[10px] tracking-[0.6em] text-cyan-400 uppercase text-center px-4">{currentService?.desc}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
export default Services
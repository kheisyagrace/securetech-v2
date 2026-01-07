"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import {
    Zap, Code, Database, Shield, Globe, Cpu, Server, Lock, Wifi, Cloud,
    Network, Terminal, Key, FileCode, Layers, Radio
} from "lucide-react";

interface TimelineEvent {
    year: string;
    title: string;
    description: string;
    highlight?: boolean;
}

interface TimelineProps {
    events: TimelineEvent[];
}

const ICONS = [
    Shield, Database, Network, Lock, Code, Server,
    Globe, Cpu, Wifi, Cloud, Zap, Terminal,
    Key, FileCode, Layers, Radio
];

export default function Timeline({ events }: TimelineProps) {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });

    const scaleY = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <div ref={ref} className="relative py-10">
            {/* Tracing Beam Container */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-1 bg-gray-200 transform md:-translate-x-1/2 rounded-full overflow-hidden">
                {/* Animated Beam */}
                <motion.div
                    className="absolute top-0 left-0 right-0 bg-gradient-to-b from-cyan-500 via-blue-500 to-indigo-600 origin-top w-full"
                    style={{ scaleY, height: "100%" }}
                />
            </div>

            {/* Events */}
            <div className="space-y-16">
                {events.map((event, index) => {
                    const isLeft = index % 2 === 0;
                    const Icon = ICONS[index % ICONS.length];

                    return (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`relative flex items-start ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                                } flex-col md:gap-8 gap-6 pl-16 md:pl-0`}
                        >
                            {/* Icon / Dot logic */}
                            <div
                                className={`absolute z-10
                                    left-6
                                    md:left-1/2
                                    ${isLeft
                                        ? 'md:-translate-x-[120%]'
                                        : 'md:translate-x-[20%]'
                                    }
                                `}
                            >

                                <motion.div
                                    className={`flex items-center justify-center w-12 h-12 rounded-full border-4 border-white shadow-lg ${event.highlight ? 'bg-gradient-to-br from-cyan-600 to-blue-700 text-white' : 'bg-white text-gray-600'
                                        }`}
                                    whileHover={{ scale: 1.1, rotate: 360 }}
                                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                                >
                                    <Icon size={20} className={event.highlight ? "text-white" : "text-gray-800"} />
                                </motion.div>
                            </div>

                            {/* Content Side */}
                            <div
                                className={`flex-1 ${isLeft ? 'md:text-right' : 'md:text-left'
                                    } w-full`}
                            >
                                <motion.div
                                    className={`bg-white border ${event.highlight ? 'border-l-4 border-l-cyan-600 shadow-xl' : 'border-gray-100 shadow-md'
                                        } rounded-xl p-6 hover:shadow-2xl transition-all duration-300 relative overflow-hidden group`}
                                    whileHover={{ y: -5 }}
                                >
                                    {/* Subtle background decoration */}
                                    <div className={`absolute top-0 ${isLeft ? 'left-0' : 'right-0'} p-4 opacity-10 group-hover:opacity-20 transition-opacity`}>
                                        <Icon size={100} />
                                    </div>

                                    <div
                                        className={`text-sm font-bold tracking-wider uppercase mb-2 ${event.highlight ? 'text-cyan-700' : 'text-gray-500'
                                            }`}
                                    >
                                        {event.year}
                                    </div>
                                    <h3 className="font-serif text-2xl font-bold text-gray-900 mb-3 group-hover:text-cyan-800 transition-colors">
                                        {event.title}
                                    </h3>
                                    <p className="text-gray-600 leading-relaxed relative z-10">
                                        {event.description}
                                    </p>
                                </motion.div>
                            </div>

                            {/* Spacer for alternating layout */}
                            <div className="hidden md:block flex-1" />
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}

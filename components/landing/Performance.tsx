"use client";
import { motion } from "framer-motion";
import { Cpu, Gauge, HardDrive, Timer } from "lucide-react";

const metrics = [
    {
        icon: Timer,
        value: "<50ms",
        label: "Interactions",
        description: "Every action feels instant",
    },
    {
        icon: HardDrive,
        value: "<100MB",
        label: "Memory Footprint",
        description: "Light on your system",
    },
    {
        icon: Gauge,
        value: "0s",
        label: "Startup Delay",
        description: "Ready when you are",
    },
    {
        icon: Cpu,
        value: "Native",
        label: "Architecture",
        description: "Built for performance",
    },
];

const features = [
    "Native desktop architecture",
    "Zero unnecessary background processes",
    "Optimized indexing for massive inboxes",
    "Instant search, even offline",
];

const Performance = () => {
    return (
        <section className="py-24 px-4 relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px]" />

            <div className="container max-w-6xl mx-auto relative">
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <span className="inline-flex items-center gap-2 text-primary text-sm font-mono mb-4">
                        <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                        Engineered for Speed
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold font-mono mb-4">
                        Performance First — By Design
                    </h2>
                </motion.div>

                {/* Metrics grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
                    {metrics.map((metric, index) => (
                        <motion.div
                            key={index}
                            className="glass-card rounded-xl p-6 text-center group hover:border-primary/30 transition-colors"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <metric.icon className="w-6 h-6 text-primary mx-auto mb-3 group-hover:scale-110 transition-transform" />
                            <div className="text-2xl md:text-3xl font-mono font-bold text-gradient mb-1">
                                {metric.value}
                            </div>
                            <div className="text-sm font-medium text-foreground mb-1">
                                {metric.label}
                            </div>
                            <div className="text-xs text-muted-foreground">
                                {metric.description}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Features list */}
                <motion.div
                    className="max-w-2xl mx-auto"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <div className="grid sm:grid-cols-2 gap-4">
                        {features.map((feature, index) => (
                            <motion.div
                                key={index}
                                className="flex items-center gap-3 px-4 py-3 rounded-lg bg-secondary/30 border border-border/30"
                                initial={{ opacity: 0, x: -10 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 + index * 0.1 }}
                            >
                                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                                <span className="text-sm text-muted-foreground">{feature}</span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Performance;

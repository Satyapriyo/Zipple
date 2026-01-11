"use client";
import { motion } from "framer-motion";
import { AlertTriangle, Zap } from "lucide-react";

const problems = [
    "Consume hundreds of MBs of RAM",
    "Lag on large inboxes",
    "Feel slow even on high-end machines",
    "Prioritize features over performance",
];

const Problem = () => {
    return (
        <section className="py-24 px-4 relative">
            <div className="container max-w-6xl mx-auto">
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold font-mono mb-4">
                        Why We&apos;re Building This
                    </h2>
                    <p className="text-xl text-muted-foreground">
                        Email clients forgot their job
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                    {/* Problem side */}
                    <motion.div
                        className="glass-card rounded-2xl p-8"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 rounded-lg bg-destructive/10">
                                <AlertTriangle className="w-5 h-5 text-destructive" />
                            </div>
                            <h3 className="text-xl font-mono font-semibold">Modern email apps:</h3>
                        </div>
                        <ul className="space-y-4">
                            {problems.map((problem, index) => (
                                <motion.li
                                    key={index}
                                    className="flex items-start gap-3 text-muted-foreground"
                                    initial={{ opacity: 0, x: -10 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2 + index * 0.1 }}
                                >
                                    <span className="w-1.5 h-1.5 rounded-full bg-destructive/60 mt-2.5 flex-shrink-0" />
                                    {problem}
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Solution side */}
                    <motion.div
                        className="glass-card rounded-2xl p-8 border-primary/20"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 rounded-lg bg-primary/10">
                                <Zap className="w-5 h-5 text-primary" />
                            </div>
                            <h3 className="text-xl font-mono font-semibold">Our belief:</h3>
                        </div>
                        <p className="text-2xl font-mono text-gradient mb-6">
                            Speed is the feature.
                        </p>
                        <p className="text-muted-foreground">
                            So we started from scratch. Native architecture. Zero bloat. Every millisecond counts.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Problem;

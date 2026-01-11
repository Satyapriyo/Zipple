"use client";
import { motion } from "framer-motion";
import { Check, X, Minus } from "lucide-react";

const comparisonData = [
    { feature: "Startup Time", ours: "Instant", theirs: "Slow on cold start", oursGood: true, theirsGood: false },
    { feature: "Memory Usage", ours: "Extremely low", theirs: "High", oursGood: true, theirsGood: false },
    { feature: "Native Performance", ours: "Yes", theirs: "Hybrid", oursGood: true, theirsGood: false },
    { feature: "Offline Speed", ours: "Full", theirs: "Limited", oursGood: true, theirsGood: false },
    { feature: "Resource Efficiency", ours: "Core focus", theirs: "Secondary", oursGood: true, theirsGood: false },
];

const Comparison = () => {
    return (
        <section className="py-24 px-4 relative">
            <div className="container max-w-4xl mx-auto">
                <motion.div
                    className="text-center mb-12"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold font-mono mb-4">
                        How We&apos;re Different
                    </h2>
                    <p className="text-muted-foreground font-mono text-sm">
                        We don&apos;t add features unless they make you faster.
                    </p>
                </motion.div>

                <motion.div
                    className="glass-card rounded-2xl overflow-hidden"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    {/* Header */}
                    <div className="grid grid-cols-3 gap-4 p-4 border-b border-border/50 bg-secondary/30">
                        <div className="text-sm font-mono text-muted-foreground">Feature</div>
                        <div className="text-sm font-mono text-center text-primary font-semibold">
                            Our App
                        </div>
                        <div className="text-sm font-mono text-center text-muted-foreground">
                            Superhuman
                        </div>
                    </div>

                    {/* Rows */}
                    {comparisonData.map((row, index) => (
                        <motion.div
                            key={index}
                            className="grid grid-cols-3 gap-4 p-4 border-b border-border/30 last:border-b-0 hover:bg-secondary/20 transition-colors"
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                        >
                            <div className="text-sm text-foreground">{row.feature}</div>
                            <div className="text-sm text-center flex items-center justify-center gap-2">
                                <Check className="w-4 h-4 text-primary" />
                                <span className="text-primary">{row.ours}</span>
                            </div>
                            <div className="text-sm text-center flex items-center justify-center gap-2 text-muted-foreground">
                                {row.theirsGood ? (
                                    <Minus className="w-4 h-4" />
                                ) : (
                                    <X className="w-4 h-4 text-destructive/60" />
                                )}
                                <span>{row.theirs}</span>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Comparison;

"use client";
import { motion } from "framer-motion";
import { Zap, Keyboard, Brain, Shield, Monitor } from "lucide-react";

const features = [
    {
        icon: Zap,
        title: "Instant Everything",
        points: [
            "Email opens instantly",
            "Search results appear as you type",
            "No loading spinners, ever",
        ],
    },
    {
        icon: Keyboard,
        title: "Keyboard-Driven Workflow",
        points: [
            "Navigate, archive, reply without mouse",
            "Fully customizable shortcuts",
            "Vim-style navigation support",
        ],
    },
    {
        icon: Brain,
        title: "Smart but Lightweight",
        points: [
            "Intelligent email grouping",
            "Priority inbox without heavy ML",
            "Local-first processing for privacy",
        ],
    },
    {
        icon: Shield,
        title: "Privacy-Respecting",
        points: [
            "No tracking pixels injected",
            "No analytics on your emails",
            "Your data stays yours",
        ],
    },
    {
        icon: Monitor,
        title: "Built for Power Users",
        points: [
            "Works with 100k+ emails",
            "For developers & founders",
            "Predictable behavior",
        ],
    },
    {
        icon: Brain,
        title: "AI-Powered Writing",
        points: [
            "Draft emails in seconds",
            "Smart reply suggestions",
            "Tone & style adjustments",
        ],
    },
];

const Features = () => {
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
                        Key Features
                    </h2>
                    <p className="text-muted-foreground">
                        Everything you need. Nothing you don&apos;t.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            className="glass-card rounded-xl p-6 hover:border-primary/30 transition-all duration-300 group"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                                    <feature.icon className="w-5 h-5 text-primary" />
                                </div>
                                <h3 className="font-mono font-semibold">{feature.title}</h3>
                            </div>
                            <ul className="space-y-2">
                                {feature.points.map((point, pointIndex) => (
                                    <li
                                        key={pointIndex}
                                        className="flex items-start gap-2 text-sm text-muted-foreground"
                                    >
                                        <span className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0" />
                                        {point}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;

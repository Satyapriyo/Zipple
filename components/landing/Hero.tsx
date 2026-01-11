"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Zap, Brain, Keyboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

const Hero = () => {
    const [email, setEmail] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || !email.includes("@")) {
            toast.error("Please enter a valid email address");
            return;
        }
        toast.success("You're on the list! We'll notify you at launch.");
        setEmail("");
    };

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Background effects */}
            <div className="absolute inset-0 bg-linear-to-b from-background via-background to-secondary/20" />

            {/* Animated speed lines */}
            <div className="absolute inset-0 overflow-hidden">
                {[...Array(5)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="speed-line w-1/2"
                        style={{ top: `${20 + i * 15}%`, left: "-50%" }}
                        animate={{ x: ["0%", "200%"] }}
                        transition={{
                            duration: 3 + i * 0.5,
                            repeat: Infinity,
                            delay: i * 0.4,
                            ease: "easeInOut",
                        }}
                    />
                ))}
            </div>

            {/* Glow orb */}
            <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] animate-pulse-glow" />

            <div className="container relative z-10 px-4 py-20">
                <motion.div
                    className="max-w-4xl mx-auto text-center"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    {/* Badge */}
                    <motion.div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border/50 bg-secondary/30 backdrop-blur-sm mb-8"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                    >
                        <Zap className="w-4 h-4 text-primary" />
                        <span className="text-sm text-muted-foreground">Coming Soon</span>
                    </motion.div>

                    {/* Main headline */}
                    <motion.h1
                        className="text-4xl sm:text-5xl md:text-7xl font-bold font-mono tracking-tight mb-6"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        Email. At the{" "}
                        <span className="text-gradient glow-text">Speed of Thought.</span>
                    </motion.h1>

                    {/* Subheadline */}
                    <motion.p
                        className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                    >
                        The fastest desktop email client ever built.
                        <br className="hidden sm:block" />
                        Minimal memory usage. Zero lag. Instant actions.
                    </motion.p>

                    {/* Feature pills */}
                    <motion.div
                        className="flex flex-wrap justify-center gap-3 mb-12"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                    >
                        <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary/50 border border-border/30">
                            <Zap className="w-4 h-4 text-primary" />
                            <span className="text-sm">Faster than Superhuman</span>
                        </div>
                        <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary/50 border border-border/30">
                            <Brain className="w-4 h-4 text-primary" />
                            <span className="text-sm">Fraction of system resources</span>
                        </div>
                        <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary/50 border border-border/30">
                            <Keyboard className="w-4 h-4 text-primary" />
                            <span className="text-sm">Keyboard-first productivity</span>
                        </div>
                    </motion.div>

                    {/* CTA Form */}
                    <motion.div
                        className="max-w-md mx-auto"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                    >
                        <p className="text-sm text-muted-foreground mb-4">
                            Get early access when we launch
                        </p>
                        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                            <Input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                // variant="hero"
                                className="flex-1"
                            />
                            <Button type="submit" variant="default" size="lg">
                                Notify Me
                            </Button>
                        </form>
                    </motion.div>
                </motion.div>
            </div>

            {/* Bottom gradient fade */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-background to-transparent" />
        </section>
    );
};

export default Hero;

"use client";
import { motion } from "framer-motion";

const Credibility = () => {
    return (
        <section className="py-20 px-4 relative">
            <div className="container max-w-4xl mx-auto">
                <motion.div
                    className="glass-card rounded-2xl p-8 md:p-12 text-center"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6">
                        Most email clients are <span className="text-foreground font-medium">bloated, slow, and waste system resources</span>.
                        <br className="hidden md:block" />
                        We&apos;re building a native-first, performance-optimized email client that respects your time — and your machine.
                    </p>

                    <div className="flex flex-wrap justify-center gap-4 md:gap-8 text-sm font-mono">
                        <span className="text-primary">No tracking junk.</span>
                        <span className="text-muted-foreground">•</span>
                        <span className="text-primary">No unnecessary animations.</span>
                        <span className="text-muted-foreground">•</span>
                        <span className="text-primary">Just speed.</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Credibility;

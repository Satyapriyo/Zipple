"use client";
import { motion } from "framer-motion";
import { Zap } from "lucide-react";

const Footer = () => {
    return (
        <footer className="py-12 px-4 border-t border-border/50">
            <div className="container max-w-6xl mx-auto">
                <motion.div
                    className="flex flex-col md:flex-row items-center justify-between gap-6"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    {/* Brand */}
                    <div className="flex items-center gap-2">
                        <div className="p-1.5 rounded-lg bg-primary/10">
                            <Zap className="w-4 h-4 text-primary" />
                        </div>
                        <span className="font-mono text-sm text-muted-foreground">
                            Built by people obsessed with performance.
                        </span>
                    </div>

                    {/* Links */}
                    <div className="flex items-center gap-6 text-sm text-muted-foreground">
                        <a href="#" className="hover:text-foreground transition-colors">
                            Privacy
                        </a>
                        <a href="#" className="hover:text-foreground transition-colors">
                            Terms
                        </a>
                        <a href="#" className="hover:text-foreground transition-colors">
                            Contact
                        </a>
                    </div>
                </motion.div>

                <motion.div
                    className="mt-8 pt-6 border-t border-border/30 text-center"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    <p className="text-xs text-muted-foreground">
                        © 2025 — Fast Email Client. Launching soon.
                    </p>
                </motion.div>
            </div>
        </footer>
    );
};

export default Footer;

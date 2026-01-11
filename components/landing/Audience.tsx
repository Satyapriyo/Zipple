"use client";
import { motion } from "framer-motion";
import { Briefcase, Code, Mail, Rocket } from "lucide-react";

const audiences = [
    { icon: Rocket, label: "Founders & executives" },
    { icon: Code, label: "Developers & engineers" },
    { icon: Mail, label: "High-volume email users" },
    { icon: Briefcase, label: "Anyone who values speed over fluff" },
];

const Audience = () => {
    return (
        <section className="py-24 px-4 relative">
            <div className="container max-w-4xl mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold font-mono mb-4">
                        Who This Is For
                    </h2>
                    <p className="text-muted-foreground mb-12">
                        If email is your command center — this is for you.
                    </p>
                </motion.div>

                <div className="grid sm:grid-cols-2 gap-4">
                    {audiences.map((audience, index) => (
                        <motion.div
                            key={index}
                            className="flex items-center gap-4 p-4 rounded-xl bg-secondary/30 border border-border/30 hover:border-primary/30 transition-all"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className="p-2 rounded-lg bg-primary/10">
                                <audience.icon className="w-5 h-5 text-primary" />
                            </div>
                            <span className="text-foreground font-medium">{audience.label}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Audience;

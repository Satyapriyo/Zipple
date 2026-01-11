"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Sparkles, Gift, Users, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

const benefits = [
    { icon: Sparkles, text: "Get notified at launch" },
    { icon: Users, text: "Receive private beta invites" },
    { icon: Gift, text: "Influence features & shortcuts" },
    { icon: DollarSign, text: "Lock in early pricing" },
];

const CTA = () => {
    const [email, setEmail] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || !email.includes("@")) {
            toast.error("Please enter a valid email address");
            return;
        }
        toast.success("You&apos;re on the list! We&apos;ll notify you at launch.");
        setEmail("");
    };

    return (
        <section className="py-24 px-4 relative overflow-hidden">
            {/* Background effects */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 rounded-full blur-[150px]" />

            <div className="container max-w-3xl mx-auto relative">
                <motion.div
                    className="glass-card rounded-2xl p-8 md:p-12 text-center border-primary/20"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <div className="inline-flex items-center gap-2 p-2 rounded-full bg-primary/10 mb-6">
                        <Mail className="w-5 h-5 text-primary" />
                    </div>

                    <h2 className="text-3xl md:text-4xl font-bold font-mono mb-4">
                        Early Access Invitation
                    </h2>
                    <p className="text-muted-foreground mb-8">
                        We&apos;re currently building the first release. Join the early access list to:
                    </p>

                    {/* Benefits */}
                    <div className="grid sm:grid-cols-2 gap-3 mb-10 max-w-md mx-auto">
                        {benefits.map((benefit, index) => (
                            <motion.div
                                key={index}
                                className="flex items-center gap-2 text-sm text-muted-foreground"
                                initial={{ opacity: 0, x: -10 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 + index * 0.1 }}
                            >
                                <benefit.icon className="w-4 h-4 text-primary" />
                                {benefit.text}
                            </motion.div>
                        ))}
                    </div>

                    {/* Form */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                    >
                        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                            <Input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}

                                className="flex-1"
                            />
                            <Button type="submit" variant="default" size="lg">
                                Join the List
                            </Button>
                        </form>
                        <p className="text-xs text-muted-foreground mt-4">
                            No spam. One email when we&apos;re ready.
                        </p>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default CTA;

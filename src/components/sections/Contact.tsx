"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Mail, Phone, MapPin, Loader2, CheckCircle2, AlertCircle } from "lucide-react";

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
        honeypot: "",
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (errorMessage) setErrorMessage(null);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        // Client-side Validation
        if (!formData.name.trim() || formData.name.trim().length < 2) {
            setErrorMessage("Please enter a valid name (at least 2 characters).");
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
            setErrorMessage("Please enter a valid email address.");
            return;
        }

        if (!formData.subject.trim() || formData.subject.trim().length < 2) {
            setErrorMessage("Please provide a subject for your message.");
            return;
        }

        if (!formData.message.trim() || formData.message.trim().length < 5) {
            setErrorMessage("Please enter a message of at least 5 characters.");
            return;
        }

        setIsSubmitting(true);
        setErrorMessage(null);

        try {
            const web3Key = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "bd54352b-b52c-422f-8867-a812d908a7d2";
            
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json",
                },
                body: JSON.stringify({
                    access_key: web3Key,
                    name: formData.name.trim(),
                    email: formData.email.trim(),
                    subject: `[Portfolio] ${formData.subject.trim()}`,
                    message: formData.message.trim(),
                    from_name: formData.name.trim(),
                    replyto: formData.email.trim(),
                    botcheck: formData.honeypot,
                }),
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                // Fallback to internal API route if Web3Forms fails
                const fallbackRes = await fetch("/api/contact", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        name: formData.name.trim(),
                        email: formData.email.trim(),
                        subject: formData.subject.trim(),
                        message: formData.message.trim(),
                        honeypot: formData.honeypot,
                        timestamp: new Date().toLocaleString("en-US", { timeZoneName: "short" }),
                    }),
                });
                const fallbackData = await fallbackRes.json();
                if (!fallbackRes.ok) {
                    throw new Error(fallbackData.error || data.message || "Failed to send message.");
                }
            }

            setSubmitted(true);
            setFormData({
                name: "",
                email: "",
                subject: "",
                message: "",
                honeypot: "",
            });

            // Keep success indicator visible
            setTimeout(() => {
                setSubmitted(false);
            }, 6000);
        } catch (err: unknown) {
            if (err instanceof Error) {
                setErrorMessage(err.message);
            } else {
                setErrorMessage("An unexpected error occurred. Please try again later.");
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="py-24 relative overflow-hidden">
            {/* Background accents */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-1/2 left-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
                        Get In <span className="text-transparent bg-clip-text text-gradient-cyan-blue">Touch</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto rounded-full glow-cyan" />
                    <p className="text-gray-400 max-w-xl mx-auto mt-4 text-sm md:text-base">
                        Have a project in mind, an opportunity, or a question? Send me a message and I&apos;ll get back to you promptly.
                    </p>
                </motion.div>

                <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
                    {/* Contact Information */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.6 }}
                        className="flex flex-col justify-center"
                    >
                        <h3 className="text-2xl md:text-3xl font-bold font-heading text-gray-100 mb-6">
                            Let&apos;s build something intelligent together.
                        </h3>
                        <p className="text-gray-400 leading-relaxed mb-10 text-sm md:text-base">
                            I&apos;m actively open to software engineering roles, AI projects, and innovative collaborations.
                            Feel free to reach out directly through the form or my social channels.
                        </p>

                        <div className="space-y-4">
                            <ContactInfoItem
                                icon={<Mail className="text-cyan-400 w-5 h-5" />}
                                title="Direct Email"
                                value="akurathileelavenkatesh@gmail.com"
                                link="mailto:akurathileelavenkatesh@gmail.com"
                            />
                            <ContactInfoItem
                                icon={<Phone className="text-purple-400 w-5 h-5" />}
                                title="Phone"
                                value="+91 9059682664"
                                link="tel:+919059682664"
                            />
                            <ContactInfoItem
                                icon={<MapPin className="text-blue-400 w-5 h-5" />}
                                title="Location"
                                value="India"
                            />
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.6 }}
                    >
                        <form
                            onSubmit={handleSubmit}
                            className="glass-card p-6 md:p-8 rounded-3xl border border-white/10 relative shadow-2xl"
                            noValidate
                        >
                            {/* Hidden spam honeypot */}
                            <div className="hidden" aria-hidden="true">
                                <input
                                    type="text"
                                    name="honeypot"
                                    tabIndex={-1}
                                    value={formData.honeypot}
                                    onChange={handleChange}
                                    autoComplete="off"
                                />
                            </div>

                            <div className="space-y-5">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                                        Your Name <span className="text-cyan-400">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        disabled={isSubmitting}
                                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/60 transition-all text-gray-100 placeholder-gray-500 text-sm disabled:opacity-60"
                                        placeholder="Leela Venkatesh"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                                        Your Email Address <span className="text-cyan-400">*</span>
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        disabled={isSubmitting}
                                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/60 transition-all text-gray-100 placeholder-gray-500 text-sm disabled:opacity-60"
                                        placeholder="yourname@domain.com"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
                                        Subject <span className="text-cyan-400">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        required
                                        disabled={isSubmitting}
                                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/60 transition-all text-gray-100 placeholder-gray-500 text-sm disabled:opacity-60"
                                        placeholder="Project Inquiry / Job Opportunity / Collaboration"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                                        Message <span className="text-cyan-400">*</span>
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        disabled={isSubmitting}
                                        rows={4}
                                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/60 transition-all text-gray-100 placeholder-gray-500 text-sm resize-none disabled:opacity-60"
                                        placeholder="Hi Leela, I'd like to talk about..."
                                    ></textarea>
                                </div>

                                {errorMessage && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs flex items-center gap-2"
                                    >
                                        <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                                        <span>{errorMessage}</span>
                                    </motion.div>
                                )}

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-semibold flex items-center justify-center gap-2 transition-all duration-300 shadow-[0_0_20px_rgba(0,255,255,0.25)] hover:shadow-[0_0_25px_rgba(0,255,255,0.45)] disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <Loader2 className="w-5 h-5 animate-spin" />
                                            <span>Sending Message...</span>
                                        </>
                                    ) : (
                                        <>
                                            <span>Send Message</span>
                                            <Send className="w-4 h-4" />
                                        </>
                                    )}
                                </button>
                            </div>

                            {/* Success Overlay Modal */}
                            <AnimatePresence>
                                {submitted && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        className="absolute inset-0 bg-black/90 backdrop-blur-md rounded-3xl flex items-center justify-center border border-green-500/40 p-6 z-20"
                                    >
                                        <div className="text-center text-green-400 max-w-sm">
                                            <div className="w-14 h-14 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-green-500/40">
                                                <CheckCircle2 className="w-7 h-7 text-green-400" />
                                            </div>
                                            <h4 className="text-xl font-bold font-heading mb-2 text-white">
                                                Message Sent Successfully!
                                            </h4>
                                            <p className="text-xs text-gray-300 leading-relaxed mb-4">
                                                Thank you for reaching out. Your message has been routed to my inbox and I will respond to you shortly.
                                            </p>
                                            <button
                                                type="button"
                                                onClick={() => setSubmitted(false)}
                                                className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors"
                                            >
                                                Close
                                            </button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

function ContactInfoItem({ icon, title, value, link }: { icon: React.ReactNode; title: string; value: string; link?: string }) {
    const content = (
        <div className="flex items-center gap-4 group p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-cyan-500/30 transition-all duration-300">
            <div className="p-3 bg-black/60 rounded-xl border border-white/10 group-hover:scale-110 group-hover:border-cyan-500/40 transition-transform">
                {icon}
            </div>
            <div>
                <p className="text-xs text-gray-400 font-medium mb-0.5">{title}</p>
                <p className="text-gray-200 font-semibold group-hover:text-white transition-colors text-sm md:text-base">{value}</p>
            </div>
        </div>
    );

    return link ? (
        <a href={link} className="block w-full">
            {content}
        </a>
    ) : (
        <div className="w-full">
            {content}
        </div>
    );
}

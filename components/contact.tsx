"use client";

import React, { useState } from 'react'
import { Mail, MapPin, Send, Github, Linkedin, Instagram } from 'lucide-react'
import { FadeIn } from "@/components/ui/motion-wrapper"

function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    })
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setStatus('loading');

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (res.ok) {
                setStatus('success');
                setFormData({ name: '', email: '', message: '' });
                setTimeout(() => setStatus('idle'), 5000);
            } else {
                console.error('Submission error:', data);
                setStatus('error');
                setTimeout(() => setStatus('idle'), 5000);
            }
        } catch (error) {
            console.error('Submission error:', error);
            setStatus('error');
            setTimeout(() => setStatus('idle'), 5000);
        }
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const socialLinks = [
        { name: 'GITHUB', icon: Github, url: 'https://github.com/VidhyarthPatel' },
        { name: 'LINKEDIN', icon: Linkedin, url: 'https://linkedin.com/in/vidhyarth-patel' },
        { name: 'INSTAGRAM', icon: Instagram, url: 'https://instagram.com/vidhyarth_patel' },
    ]

    return (
        <section id="contact" className="py-20">
            <div className="flex items-end justify-between mb-8">
                <h2 className="text-2xl font-bold tracking-wide">GET IN TOUCH</h2>
                <span className="text-xs font-mono text-muted-foreground">{"/// SECTION: 09"}</span>
            </div>

            {/* Main Grid Container */}
            <FadeIn className="border border-border bg-background">
                <div className="grid lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-border">

                    {/* Left Column: Info & Socials */}
                    <div className="lg:col-span-1 flex flex-col divide-y divide-border">
                        {/* Header Cell */}
                        <div className="p-6 bg-secondary/30">
                            <p className="text-xs font-mono text-muted-foreground mb-2">STATUS</p>
                            <div className="flex items-center gap-2">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                                </span>
                                <span className="text-sm font-medium">Open to Opportunities</span>
                            </div>
                        </div>

                        {/* Contact Details */}
                        <div className="p-6 space-y-6 flex-1">
                            <div className="group">
                                <p className="text-xs font-mono text-muted-foreground mb-2">EMAIL_ADDRESS</p>
                                <a
                                    href="mailto:vidhyarthpatel@example.com"
                                    className="flex items-center gap-2 text-sm hover:text-primary transition-colors"
                                >
                                    <Mail className="w-4 h-4" />
                                    <span>vidyarthpatel@gmail.com</span>
                                </a>
                            </div>

                            <div className="group">
                                <p className="text-xs font-mono text-muted-foreground mb-2">BASE_LOCATION</p>
                                <div className="flex items-center gap-2 text-sm">
                                    <MapPin className="w-4 h-4" />
                                    <span>Gujarat, India</span>
                                </div>
                            </div>
                        </div>

                        {/* Social Grid */}
                        <div className="grid grid-cols-3 divide-x divide-border">
                            {socialLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="aspect-square flex flex-col items-center justify-center gap-2 hover:bg-secondary/50 transition-colors group"
                                    aria-label={link.name}
                                >
                                    <link.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Right Column: Form */}
                    <div className="lg:col-span-2">
                        {status === 'success' ? (
                            <div className="h-full flex flex-col items-center justify-center p-8 text-center space-y-4 animate-in fade-in zoom-in duration-300">
                                <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mb-2">
                                    <Send className="w-8 h-8 text-green-500" />
                                </div>
                                <h3 className="text-xl font-bold">Message Sent!</h3>
                                <p className="text-muted-foreground max-w-md">
                                    Thank you for contacting me. I’ll get back to you soon.
                                </p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="h-full flex flex-col divide-y divide-border">
                                {/* Name Row */}
                                <div className="grid md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-border">
                                    <div className="md:col-span-1 p-4 bg-secondary/10 flex items-center">
                                        <label htmlFor="name" className="text-xs font-mono text-muted-foreground">INPUT: NAME</label>
                                    </div>
                                    <div className="md:col-span-3">
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className="w-full h-full p-4 bg-transparent border-none focus:ring-0 focus:bg-secondary/30 transition-colors outline-none placeholder:text-muted-foreground/50"
                                            placeholder="Enter your name..."
                                        />
                                    </div>
                                </div>

                                {/* Email Row */}
                                <div className="grid md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-border">
                                    <div className="md:col-span-1 p-4 bg-secondary/10 flex items-center">
                                        <label htmlFor="email" className="text-xs font-mono text-muted-foreground">INPUT: EMAIL</label>
                                    </div>
                                    <div className="md:col-span-3">
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full h-full p-4 bg-transparent border-none focus:ring-0 focus:bg-secondary/30 transition-colors outline-none placeholder:text-muted-foreground/50"
                                            placeholder="Enter your email..."
                                        />
                                    </div>
                                </div>

                                {/* Message Row */}
                                <div className="grid md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-border flex-1">
                                    <div className="md:col-span-1 p-4 bg-secondary/10">
                                        <label htmlFor="message" className="text-xs font-mono text-muted-foreground">INPUT: MESSAGE</label>
                                    </div>
                                    <div className="md:col-span-3">
                                        <textarea
                                            id="message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            rows={8}
                                            className="w-full h-full p-4 bg-transparent border-none focus:ring-0 focus:bg-secondary/30 transition-colors outline-none resize-none placeholder:text-muted-foreground/50"
                                            placeholder="Type your message here..."
                                        />
                                    </div>
                                </div>

                                {/* Submit Row */}
                                <button
                                    type="submit"
                                    disabled={status === 'loading'}
                                    className="w-full p-4 bg-primary text-primary-foreground hover:bg-primary/90 transition-all flex items-center justify-between group disabled:opacity-70 disabled:cursor-not-allowed"
                                >
                                    <span className="font-mono font-bold tracking-wider">
                                        {status === 'loading' ? 'TRANSMITTING...' :
                                            status === 'error' ? 'TRANSMISSION_FAILED' :
                                                'INITIALIZE_TRANSMISSION'}
                                    </span>
                                    <Send className={`w-4 h-4 transition-transform ${status === 'loading' ? 'animate-pulse' : 'group-hover:translate-x-1'}`} />
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </FadeIn>
        </section>
    )
}

export default Contact

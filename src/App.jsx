import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Send,
    Instagram,
    Linkedin,
    Globe,
    Coffee,
    ExternalLink,
    Check,
    Share2,
    Sparkles,
    TrendingUp,
    Users
} from 'lucide-react';

// --- DATA ---
const USER_DATA = {
    name: "Javoxir Aliyev",
    role: "Digital Marketing Expert",
    bio: "Targeting | Seles | O'quv markazlarni rivojlantirish",
    avatar: "/avatar.jpg",
    links: [
        {
            id: 1,
            title: "Mening Keyslarim",
            url: "https://javoxiraliyev.uz",
            icon: <Globe className="w-5 h-5" />,
            color: "from-blue-500 to-cyan-400"
        },
        {
            id: 2,
            title: "Telegram Kanalim",
            url: "https://t.me/javoxiraliyev",
            icon: <Send className="w-5 h-5" />,
            color: "from-blue-400 to-blue-600"
        },
        {
            id: 3,
            title: "Bepul Konsultatsiya",
            url: "https://t.me/javoxiraliyev",
            icon: <Coffee className="w-5 h-5" />,
            color: "from-orange-400 to-pink-500"
        },
    ],
    socials: [
        { icon: <Instagram className="w-5 h-5" />, url: "https://instagram.com/javoxiraliyev.uz", label: "Instagram" },
        { icon: <Send className="w-5 h-5" />, url: "https://t.me/javoxiraliyev", label: "Telegram" },
        { icon: <Linkedin className="w-5 h-5" />, url: "https://linkedin.com", label: "LinkedIn" },
    ],
    stats: [
        { label: "Lidlar", value: "500+", icon: <Users className="w-4 h-4 text-blue-400" /> },
        { label: "ROAS", value: "450%", icon: <TrendingUp className="w-4 h-4 text-green-400" /> },
        { label: "Tajriba", value: "3 yil", icon: <Sparkles className="w-4 h-4 text-purple-400" /> },
    ]
};

// --- COMPONENTS ---

const Background = () => (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] animate-pulse-slow" style={{ animationDelay: '2s' }} />
        <div className="absolute top-[40%] left-[50%] transform -translate-x-1/2 w-[300px] h-[300px] bg-pink-500/10 rounded-full blur-[100px]" />

        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
    </div>
);

const UserProfile = ({ data }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center mb-10 text-center relative z-10"
    >
        <div className="relative mb-6">
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 animate-spin-slow blur-md opacity-70" />
            <div className="relative p-1 bg-black rounded-full">
                <img
                    src={data.avatar}
                    alt={data.name}
                    className="w-28 h-28 rounded-full object-cover border-2 border-white/10"
                />
            </div>
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5, type: "spring" }}
                className="absolute bottom-0 right-1 bg-blue-500 text-white p-1.5 rounded-full border-4 border-black"
            >
                <Check className="w-4 h-4" strokeWidth={3} />
            </motion.div>
        </div>

        <h1 className="font-heading text-3xl md:text-4xl font-bold text-white mb-2 tracking-tight">
            {data.name}
        </h1>
        <p className="text-purple-400 font-medium mb-3">{data.role}</p>
        <p className="text-gray-400 text-sm max-w-xs leading-relaxed font-light">
            {data.bio}
        </p>

        {/* Stats Row */}
        <div className="flex gap-4 mt-6">
            {data.stats.map((stat, idx) => (
                <div key={idx} className="flex flex-col items-center px-4 py-2 bg-white/5 rounded-2xl border border-white/5 backdrop-blur-sm">
                    <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-1">
                        {stat.icon}
                        {stat.label}
                    </div>
                    <span className="font-heading font-bold text-white text-lg">{stat.value}</span>
                </div>
            ))}
        </div>
    </motion.div>
);

const LinkCard = ({ link, index }) => (
    <motion.a
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 + 0.3 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="group relative flex items-center w-full p-4 mb-3 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 rounded-2xl backdrop-blur-md transition-all overflow-hidden"
    >
        <div className={`absolute inset-0 bg-gradient-to-r ${link.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />

        <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-white/5 group-hover:bg-white/10 transition-colors mr-4 text-white">
            {link.icon}
        </div>

        <div className="flex-1">
            <h3 className="font-heading font-medium text-white text-lg group-hover:translate-x-1 transition-transform">{link.title}</h3>
        </div>

        <div className="bg-white/5 p-2 rounded-full opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all">
            <ExternalLink className="w-4 h-4 text-white/70" />
        </div>
    </motion.a>
);

const SocialLinks = ({ socials }) => (
    <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="flex justify-center gap-4 mt-8"
    >
        {socials.map((social, idx) => (
            <motion.a
                key={idx}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -5 }}
                className="p-3 bg-white/5 border border-white/5 rounded-full text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all"
            >
                {social.icon}
            </motion.a>
        ))}
    </motion.div>
);

function App() {
    return (
        <div className="min-h-screen w-full flex justify-center font-sans">
            <Background />

            <main className="w-full max-w-md px-4 py-12 relative z-10 flex flex-col">
                <UserProfile data={USER_DATA} />

                <div className="w-full flex-1">
                    {USER_DATA.links.map((link, index) => (
                        <LinkCard key={link.id} link={link} index={index} />
                    ))}
                </div>

                <SocialLinks socials={USER_DATA.socials} />

                <footer className="text-center mt-12 text-xs text-gray-600">
                    © {new Date().getFullYear()} Javoxir Aliyev. All rights reserved.
                </footer>
            </main>
        </div>
    );
}

export default App;

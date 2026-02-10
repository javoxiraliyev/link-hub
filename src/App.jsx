import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Github,
    Linkedin,
    Instagram,
    Send,
    Share2,
    ExternalLink,
    Code2,
    Coffee,
    Globe,
    Mail,
    Check
} from 'lucide-react';

// --- RO'YXAT VA DATA ---
const USER_DATA = {
    name: "Javoxir Aliyev",
    bio: "Targeting | Digital Marketing Mutaxassisi | Seles | O'quv markazlarni rivojlantirish",
    avatar: "/avatar.jpg", // Iltimos, rasmingizni 'public' papkasiga 'avatar.jpg' nomi bilan saqlang
    links: [
        {
            id: 1,
            title: "Mening Keyslarim",
            url: "https://javoxiraliyev.uz",
            icon: <Globe className="w-5 h-5" />,
        },
        {
            id: 2,
            title: "Telegram Kanalim",
            url: "https://t.me/javoxiraliyev",
            icon: <Send className="w-5 h-5" />,
        },
        {
            id: 3,
            title: "Bepul Konsultatsiya",
            url: "https://t.me/javoxiraliyev",
            icon: <Coffee className="w-5 h-5" />,
        },
    ],
    socials: [
        { icon: <Instagram className="w-6 h-6" />, url: "https://instagram.com/javoxiraliyev.uz", label: "Instagram" },
        { icon: <Send className="w-6 h-6" />, url: "https://t.me/javoxiraliyev", label: "Telegram" },
        { icon: <Linkedin className="w-6 h-6" />, url: "https://linkedin.com", label: "LinkedIn" },
    ],
    portfolio: [
        {
            id: 1,
            title: "O'quv Markazi",
            result: "500+ Lidlar",
            roi: "ROAS: 450%",
            description: "Targeting orqali 1 oyda 500 ta yangi o'quvchi jalb kildik.",
        },
        {
            id: 2,
            title: "Kiyim Do'koni",
            result: "Sotuvlar 3x oshdi",
            roi: "ROAS: 320%",
            description: "Instagram reklama strategiyasini o'zgartirib, sotuvni oshirdik.",
        },
        {
            id: 3,
            title: "Ko'chmas Mulk",
            result: "50 ta Sifatli Lid",
            roi: "Byudjet: $500",
            description: "Premium auditoriyaga qaratilgan maxsus reklama kampaniyasi.",
        }
    ]
};

const PortfolioSection = ({ items }) => (
    <div className="w-full mt-8 mb-8">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">Mening Natijalarim</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {items.map((item, index) => (
                <motion.div
                    key={item.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white/5 backdrop-blur-sm border border-white/10 p-5 rounded-2xl hover:bg-white/10 transition-all"
                >
                    <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xl font-semibold text-purple-300">{item.title}</h3>
                        <span className="bg-green-500/20 text-green-300 text-xs px-2 py-1 rounded-full">{item.roi}</span>
                    </div>
                    <p className="text-2xl font-bold text-white mb-2">{item.result}</p>
                    <p className="text-gray-400 text-sm">{item.description}</p>
                </motion.div>
            ))}
        </div>
    </div>
);

const LinkButton = ({ link }) => {
    const handleClick = () => {
        console.log(`Link bosildi: ${link.title} (${link.url})`);
    };

    return (
        <motion.a
            href={link.url}
            target={link.url.startsWith('#') ? "_self" : "_blank"}
            rel="noopener noreferrer"
            onClick={handleClick}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.02, backgroundColor: "rgba(255, 255, 255, 0.15)" }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center w-full p-4 mb-4 text-white transition-all bg-white/10 backdrop-blur-md rounded-xl border border-white/10 hover:border-white/20 shadow-lg group relative overflow-hidden"
        >
            {/* Yaltiroq effekt */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12 translate-x-[-150%] transition-transform duration-1000 group-hover:translate-x-[150%] pointer-events-none" />

            <div className="flex items-center justify-center w-10 h-10 mr-4 text-purple-300 bg-white/5 rounded-lg group-hover:text-white transition-colors">
                {link.icon}
            </div>
            <span className="flex-1 text-lg font-medium text-center md:text-left">{link.title}</span>
            <ExternalLink className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-50 transition-opacity" />
        </motion.a>
    );
};

const SocialRow = ({ socials }) => (
    <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex justify-center gap-6 mt-12 mb-8"
    >
        {socials.map((social, index) => (
            <motion.a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                whileHover={{ scale: 1.2, color: "#a855f7" }} // Purple-500
                whileTap={{ scale: 0.9 }}
                className="text-gray-400 transition-colors hover:text-purple-400"
            >
                {social.icon}
            </motion.a>
        ))}
    </motion.div>
);

const ShareButton = () => {
    const [copied, setCopied] = useState(false);

    const handleShare = () => {
        navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <motion.button
            onClick={handleShare}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="fixed top-6 right-6 p-3 text-white bg-white/10 backdrop-blur-md rounded-full shadow-lg border border-white/10 hover:bg-white/20 transition-all z-50"
            title="Havolani nusxalash"
        >
            <AnimatePresence mode='wait'>
                {copied ? (
                    <motion.div
                        key="check"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                    >
                        <Check className="w-5 h-5 text-green-400" />
                    </motion.div>
                ) : (
                    <motion.div
                        key="share"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                    >
                        <Share2 className="w-5 h-5" />
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.button>
    );
};

const Profile = ({ data }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center mb-10 text-center"
    >
        <div className="relative mb-6 group">
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-purple-600 to-blue-500 blur-lg opacity-75 group-hover:opacity-100 transition-opacity animate-pulse"></div>
            <img
                src={data.avatar}
                alt={data.name}
                className="relative w-32 h-32 rounded-full object-cover border-4 border-gray-900 shadow-2xl"
            />
        </div>
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 mb-3">
            {data.name}
        </h1>
        <p className="text-gray-400 max-w-sm leading-relaxed text-sm md:text-base">
            {data.bio}
        </p>
    </motion.div>
);

function App() {
    return (
        <div className="min-h-screen w-full bg-gradient-to-br from-gray-900 via-gray-950 to-black font-sans selection:bg-purple-500/30">

            {/* Orqa fon effektlari */}
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-600/20 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-blue-600/10 rounded-full blur-[120px]" />
            </div>

            <main className="relative z-10 container mx-auto px-4 py-16 flex flex-col items-center max-w-2xl">
                <ShareButton />
                <Profile data={USER_DATA} />

                <div className="w-full flex flex-col gap-2">
                    {USER_DATA.links.map((link, index) => (
                        <motion.div
                            key={link.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <LinkButton link={link} />
                        </motion.div>
                    ))}
                </div>

                <PortfolioSection items={USER_DATA.portfolio} />

                <SocialRow socials={USER_DATA.socials} />

                <footer className="text-gray-600 text-sm mt-8">
                    © {new Date().getFullYear()} {USER_DATA.name}
                </footer>
            </main>
        </div>
    );
}

export default App;

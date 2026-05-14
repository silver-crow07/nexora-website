"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

export default function Hero() {
    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-32 md:pt-40"
        >

            <div className="glow top-20 left-10"></div>
            <div className="glow bottom-10 right-10"></div>

            <div className="relative z-10 max-w-5xl text-center">

                <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight"
                >
                    Premium Digital
                    <span className="text-yellow-500"> Experiences</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    className="mt-8 text-lg md:text-xl text-gray-400 max-w-2xl mx-auto"
                >
                    NEXORA builds modern websites, digital products,
                    and scalable online experiences for ambitious brands.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="mt-10 flex items-center justify-center gap-4"
                >
                    <div className="mt-10 flex items-center justify-center gap-4 flex-wrap">
                        <Button>
                            Start Project
                        </Button>

                        <Button variant="secondary">
                            View Work
                        </Button>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
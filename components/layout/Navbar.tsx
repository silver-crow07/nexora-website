"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";
import Button from "../ui/Button";
import { siteData } from "@/data/siteData";
import Image from "next/image";

const links = siteData.navigation;

export default function Navbar() {
    const [active, setActive] = useState("#home");
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const sections = links.map((link) =>
                document.querySelector(link.href)
            );

            sections.forEach((section) => {
                if (!section) return;

                const rect = section.getBoundingClientRect();

                if (rect.top <= 120 && rect.bottom >= 120) {
                    setActive(`#${section.id}`);
                }
            });
        };

        window.addEventListener("scroll", handleScroll);

        return () =>
            window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl border-b border-white/10 bg-black/30">
            <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

                <a
                    href="#home"
                    className="flex items-center gap-3"
                >
                    <Image
                        src="/h-logo.png"
                        alt="NEXORA Logo"
                        width={85}
                        height={45}
                        className="rounded-full object-cover"
                    />
                </a>

                <div className="hidden md:flex items-center gap-8">

                    {links.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className={clsx(
                                "transition text-sm",
                                active === link.href
                                    ? "text-yellow-500"
                                    : "text-gray-300 hover:text-white"
                            )}
                        >
                            {link.name}
                        </a>
                    ))}

                </div>

                <div className="hidden md:block">
                    <Button>
                        Let's Talk
                    </Button>
                </div>

                <button
                    className="md:hidden text-3xl"
                    onClick={() => setOpen(!open)}
                >
                    ☰
                </button>

            </nav>

            {open && (
                <div className="md:hidden border-t border-white/10 bg-black px-6 py-6 flex flex-col gap-4">

                    {links.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={() => setOpen(false)}
                        >
                            {link.name}
                        </a>
                    ))}

                    <div className="mt-4">
                        <Button>
                            Let's Talk
                        </Button>
                    </div>

                </div>
            )}
        </header>
    );
}
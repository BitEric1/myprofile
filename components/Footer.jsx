import Image from "next/image";
import discord from "../public/discord.svg";
import figma from "../public/figma.svg";
import github from "../public/github.svg";
import { Logo } from "./Logo";
export default function Footer() {
    const media = [
        { id: 1, name: "GitHub", href: "#!", img: github },
        { id: 2, name: "Figma", href: "#!", img: figma },
        { id: 3, name: "Discord", href: "#!", img: discord },
    ];
    return (
        <footer className="relative py-8">
            <div className="w-full absolute top-0 left-0 right-0 h-px bg-[#ABB2BF]"></div>
            <div className="container">
                <div className="flex items-center justify-between">
                    <div>
                        <div className="flex items-center gap-6">
                            <Logo />
                            <a href="mailto:hoangbit185@gmail.com">
                                hoangbit185@gmail.com
                            </a>
                        </div>
                        <p className="mt-4">
                            Web designer and front-end developer
                        </p>
                    </div>
                    <div>
                        <h2 className="text-2xl font-medium">Media</h2>
                        <ul className="flex items-center mt-3 gap-2">
                            {media.map((item) => (
                                <li key={item.id}>
                                    <a href={item.href}>
                                        <Image
                                            src={item.img}
                                            alt={item.name}
                                            width={32}
                                            height={32}
                                        />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
                <p className="text-center mt-12">
                    © Copyright 2025 ❤️ Made by Bit Eric
                </p>
            </div>
        </footer>
    );
}

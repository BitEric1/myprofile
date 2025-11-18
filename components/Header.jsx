import Image from "next/image";
import arrow from "../public/arrow-down.svg";
import { Logo } from "./Logo";
export default function Header() {
    const nav = [
        { id: 1, name: "home", href: "#home" },
        {
            id: 2,
            name: "mycv",
            href: "#mycv",
        },
        {
            id: 3,
            name: "about me",
            href: "#aboutme",
        },
        {
            id: 4,
            name: "contact",
            href: "#contact",
        },
    ];
    return (
        <header className="fixed top-0 left-0 right-0 z-40 bg-background/70 backdrop-blur-md">
            <div className="container mx-auto py-8 flex items-center justify-between">
                <Logo />
                <div className="flex items-center gap-8">
                    <nav>
                        <ul className="flex items-center gap-8">
                            {nav.map((item) => (
                                <li key={item.id}>
                                    <a href={item.href} className="font-medium">
                                        <span className="text-[#C778DD]">
                                            #
                                        </span>
                                        {item.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <div className="flex items-center gap-1 cursor-pointer">
                        <p>EN</p>
                        <Image src={arrow} alt="Arrow Down" />
                    </div>
                </div>
            </div>
        </header>
    );
}

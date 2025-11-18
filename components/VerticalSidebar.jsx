import Image from "next/image";
import discord from "../public/discord.svg";
import figma from "../public/figma.svg";
import github from "../public/github.svg";
import line from "../public/line.svg";

const VerticalSidebar = () => {
    return (
        <div className="container relative z-50">
            <div className="fixed left-8 top-0 h-full flex flex-col items-center gap-6">
                <div>
                    <div className="w-px h-[190px] bg-[#ABB2BF]">
                        <Image src={line} alt="Line" />
                    </div>
                </div>
                <div className="flex flex-col items-center gap-6">
                    <a href="#!">
                        <Image
                            src={github}
                            alt="GitHub"
                            width={32}
                            height={32}
                        />
                    </a>
                    <a href="#!">
                        <Image src={figma} alt="Figma" width={32} height={32} />
                    </a>
                    <a href="#!">
                        <Image
                            src={discord}
                            alt="Discord"
                            width={32}
                            height={32}
                        />
                    </a>
                </div>
            </div>
        </div>
    );
};

export default VerticalSidebar;

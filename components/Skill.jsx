import Image from "next/image";
import logoOutline from "../public/logo-outline.svg";
import Card from "./Card";
import Dot from "./Dot";

const Skill = () => {
    const skills = [
        {
            name: "Languages",
            items: ["JavaScript", "Python", "PHP", "C++"],
        },
        {
            name: "Databases",
            items: ["MySQL", "MongoDB", "PostgreSQL"],
        },
        {
            name: "Others",
            items: ["HTML", "CSS", "EJS", "TailwindCSS", "Bootstrap"],
        },
        {
            name: "Tools",
            items: ["Git", "VSCode", "Figma", "Font Awesome"],
        },
        {
            name: "Frameworks",
            items: ["React", "Next.js", "Express.js"],
        },
    ];
    return (
        <div className="pt-[100px]">
            <div className="flex items-center gap-4">
                <h2 className="text-[32px] font-medium">
                    <span className="text-[#C778DD]">#</span>skills
                </h2>
                <div className="w-[510px] h-px bg-[#C778DD]"></div>
            </div>
            <div className="mt-11 flex gap-16">
                {/* Left decor */}
                <div className="relative w-[350px] h-[282px]">
                    <div>
                        <div className="absolute top-[38px] left-0 w-16 h-16">
                            <Dot row={5} />
                        </div>
                        <div className="absolute top-0 right-9 w-[86px] h-[86px] border border-[#ABB2BF]"></div>
                    </div>
                    <div>
                        <Image
                            src={logoOutline}
                            alt="Logo Outline"
                            width={112}
                            height={112}
                            className="absolute bottom-0 left-[15px] -z-10"
                        />
                        <div className="absolute bottom-[76px] right-[110px] w-16 h-16">
                            <Dot row={5} />
                        </div>
                        <div className="absolute right-0 bottom-[38px] w-[52px] h-[52px] border border-[#ABB2BF]"></div>
                    </div>
                </div>
                {/* Skill */}
                <div className="grid grid-cols-3 gap-4 ml-auto">
                    <div>
                        <Card data={skills[0]} />
                    </div>
                    <div>
                        <Card data={skills[1]} />
                        <Card data={skills[2]} />
                    </div>
                    <div>
                        <Card data={skills[3]} />
                        <Card data={skills[4]} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Skill;

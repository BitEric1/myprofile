import Card from "@/components/Card";
import Dot from "@/components/Dot";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import VerticalSidebar from "@/components/VerticalSidebar";
import Image from "next/image";
import avatar from "../../public/avatar2.png";
import logoOutline from "../../public/logo-outline.svg";

export default function AboutPage() {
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
            items: [
                "Git",
                "VSCode",
                "Figma",
                "Font Awesome",
                "Linux",
                "Apache",
            ],
        },
        {
            name: "Frameworks",
            items: ["React", "Next.js", "Express.js"],
        },
        {
            name: "Databases",
            items: ["MySQL", "MongoDB", "PostgreSQL"],
        },
    ];
    const funfacts = [
        "I like winter more than summer.",
        "I often bike with my friends on weekends.",
        "My favorite movie is Doraemon",
        "I am still in school",
    ];
    return (
        <div className="container">
            <VerticalSidebar />
            <Header />
            <div className="pt-[110px]">
                <div>
                    <h2 className="text-[32px] font-medium">
                        <span className="text-[#C778DD]">/</span>about-me
                    </h2>
                    {/* <div className="w-[326px] h-px bg-[#C778DD]"></div> */}
                    <p>Who am i?</p>
                </div>
            </div>
            <div className="mt-[50px]">
                <div className="flex gap-[170px]">
                    <div className="w-[515px]">
                        <p className="mb-7 leading-[26px]">Hello, i’m Elias!</p>
                        <p className="mb-7 leading-[26px]">
                            I’m a self-taught front-end developer based in Kyiv,
                            Ukraine. I can develop responsive websites from
                            scratch and raise them into modern user-friendly web
                            experiences.
                        </p>
                        <p className="leading-[26px]">
                            Transforming my creativity and knowledge into a
                            websites has been my passion for over a year. I have
                            been helping various clients to establish their
                            presence online. I always strive to learn about the
                            newest technologies and frameworks.
                        </p>
                    </div>
                    <div className="relative">
                        <div className="absolute w-[84px] h-[84px]">
                            <Dot row={5} />
                        </div>
                        <Image src={avatar} alt="Avatar" />
                        <div className="absolute w-[84px] h-[84px] bottom-14 right-4">
                            <Dot row={5} />
                        </div>
                        <div className="bg-[#C778DD] w-[270px] h-px ml-[13%]"></div>
                    </div>
                </div>
            </div>
            <div className="pt-28">
                <div className="flex items-center gap-4">
                    <h2 className="text-[32px] font-medium">
                        <span className="text-[#C778DD]">#</span>skills
                    </h2>
                    {/* <div className="w-[510px] h-px bg-[#C778DD]"></div> */}
                </div>
                <div className="mt-8 grid grid-cols-5 gap-4 ml-auto">
                    <div>
                        <Card data={skills[0]} />
                    </div>
                    <div>
                        <Card data={skills[2]} />
                    </div>
                    <div>
                        <Card data={skills[3]} />
                    </div>
                    <div>
                        <Card data={skills[1]} />
                    </div>
                    <div>
                        <Card data={skills[4]} />
                    </div>
                </div>
            </div>
            <div className="pt-28">
                <div className="flex items-center gap-4">
                    <h2 className="text-[32px] font-medium">
                        <span className="text-[#C778DD]">#</span>my-fun-facts
                    </h2>
                    {/* <div className="w-[510px] h-px bg-[#C778DD]"></div> */}
                </div>
                <div className="flex gap-[100px] items-center">
                    <div className="mt-8 grid grid-cols-2 gap-4 ml-auto">
                        {funfacts.map((fact, index) => (
                            <p
                                key={index}
                                className="grow-0 p-2 border border-[#ABB2BF] text-[#ABB2BF]"
                            >
                                {fact}
                            </p>
                        ))}
                    </div>
                    <div>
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
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
}

import Image from "next/image";
import avatar from "../public/avatar2.png";
import { ButtonPrimary } from "./Button";
import Dot from "./Dot";

const About = () => {
    return (
        <div id="aboutme" className="pt-[110px]">
            <div className="flex items-center gap-4">
                <h2 className="text-[32px] font-medium">
                    <span className="text-[#C778DD]">#</span>about-me
                </h2>
                <div className="w-[326px] h-px bg-[#C778DD]"></div>
            </div>
            <div className="flex gap-[170px]">
                <div className="w-[515px]">
                    <p className="mb-7 leading-[26px]">Hello, i’m Elias!</p>
                    <p className="mb-7 leading-[26px]">
                        I’m a self-taught front-end developer based in Kyiv,
                        Ukraine. I can develop responsive websites from scratch
                        and raise them into modern user-friendly web
                        experiences.
                    </p>
                    <p className="leading-[26px]">
                        Transforming my creativity and knowledge into a websites
                        has been my passion for over a year. I have been helping
                        various clients to establish their presence online. I
                        always strive to learn about the newest technologies and
                        frameworks.
                    </p>
                    <div className="mt-7 w-40">
                        <ButtonPrimary text="Read more ->" href="/about" />
                    </div>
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
    );
};

export default About;

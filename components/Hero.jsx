import Image from "next/image";
import avatar from "../public/avatar.png";
import heroOutline from "../public/logo-outline.svg";
import { ButtonPrimary } from "./Button";
import Dot from "./Dot";

const Hero = () => {
    return (
        <div id="home" className="flex justify-between pt-[100px] gap-[30px]">
            <div className="mt-[74px]">
                <h2 className="text-[32px] font-semibold">
                    Hello, my name is{" "}
                    <span className="text-[#C778DD]">Bit</span>
                </h2>
                <p className="text-3xl font-semibold mt-6 w-[500px]">
                    I&apos;m a{" "}
                    <span className="text-[#C778DD]">web designer</span> and{" "}
                    <span className="text-[#C778DD]">front-end developer</span>
                </p>
                <p className="w-[460px] mt-6 text-lg leading-[25px]">
                    He crafts responsive websites where technologies meet
                    creativity
                </p>
                <div className="mt-6 w-40">
                    <ButtonPrimary text="Contact Me ->" />
                </div>
            </div>
            <div>
                <div className="relative">
                    <Image
                        src={heroOutline}
                        alt="Hero Outline"
                        width={155}
                        height={155}
                        className="absolute top-16 -left-3 -z-10"
                    />
                    <Image src={avatar} alt="Avatar" width={456} height={386} />
                    <div className="absolute w-[84px] h-[84px] bottom-14 right-4">
                        <Dot row={5} />
                    </div>
                </div>
                <p className="flex items-center gap-2.5 justify-center border border-[#ABB2BF] p-2 w-[402px] mx-auto">
                    <div className="w-4 h-4 border border-[#C778DD] bg-[#C778DD]"></div>{" "}
                    Currently working on Portfolio
                </p>
            </div>
        </div>
    );
};

export default Hero;

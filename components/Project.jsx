import Image from "next/image";
import Link from "next/link";
import project_1 from "../public/project-1.jpg";
import { ButtonPrimary, ButtonSecondary } from "./Button";

const Project = () => {
    return (
        <div className="pt-[100px]">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <h2 className="text-[32px] font-medium">
                        <span className="text-[#C778DD]">#</span>projects
                    </h2>
                    <div className="w-[510px] h-px bg-[#C778DD]"></div>
                </div>
                <div>
                    <Link href="#!" className="font-medium">
                        View all ~~&gt;
                    </Link>
                </div>
            </div>
            <div className="mt-12 flex gap-4">
                {/* List */}
                <div className="border border-[#ABB2BF] overflow-hidden">
                    <div className="relative group overflow-hidden rounded-xl">
                        <Image
                            src={project_1}
                            alt="Project 1"
                            className="w-full h-[201px] object-cover hover:scale-105 transition-transform duration-300"
                        />
                        <span
                            class="absolute top-0 left-[-150%] w-1/2 h-full
                                bg-white/20
                                transform -skew-x-12
                                group-hover:left-[150%]
                                transition-all duration-700 ease-out"
                        ></span>
                    </div>
                    <div className="border-t border-[#ABB2BF]">
                        <div className="flex p-2 items-center gap-2 flex-wrap text-[#ABB2BF]">
                            <span>HTML</span>
                            <span>CSS</span>
                            <span>JavaScript</span>
                            <span>HTML</span>
                            <span>JavaScript</span>
                            <span>CSS</span>
                        </div>
                    </div>
                    <div className="p-4 border-t border-[#ABB2BF]">
                        <div>
                            <h3 className="text-2xl font-medium">
                                AI Photo Editing
                            </h3>
                            <p className="py-4 text-[#ABB2BF]">
                                An AI-powered tool for enhancing and retouching
                                photos.
                            </p>
                        </div>
                        <div className="flex gap-4">
                            <ButtonPrimary text="Live <~>" />
                            <ButtonSecondary text="Source >=" />
                        </div>
                    </div>
                </div>
                <div className="border border-[#ABB2BF] overflow-hidden">
                    <div className="relative group overflow-hidden rounded-xl">
                        <Image
                            src={project_1}
                            alt="Project 1"
                            className="w-full h-[201px] object-cover hover:scale-105 transition-transform duration-300"
                        />
                        <span
                            class="absolute top-0 left-[-150%] w-1/2 h-full
                                bg-white/20
                                transform -skew-x-12
                                group-hover:left-[150%]
                                transition-all duration-700 ease-out"
                        ></span>
                    </div>
                    <div className="border-t border-[#ABB2BF]">
                        <div className="flex p-2 items-center gap-2 flex-wrap text-[#ABB2BF]">
                            <span>HTML</span>
                            <span>CSS</span>
                            <span>JavaScript</span>
                            <span>HTML</span>
                            <span>JavaScript</span>
                            <span>CSS</span>
                        </div>
                    </div>
                    <div className="p-4 border-t border-[#ABB2BF]">
                        <div>
                            <h3 className="text-2xl font-medium">
                                AI Photo Editing
                            </h3>
                            <p className="py-4 text-[#ABB2BF]">
                                An AI-powered tool for enhancing and retouching
                                photos.
                            </p>
                        </div>
                        <div className="flex gap-4">
                            <ButtonPrimary text="Live <~>" />
                            <ButtonSecondary text="Source >=" />
                        </div>
                    </div>
                </div>
                <div className="border border-[#ABB2BF] overflow-hidden">
                    <div className="relative group overflow-hidden rounded-xl">
                        <Image
                            src={project_1}
                            alt="Project 1"
                            className="w-full h-[201px] object-cover hover:scale-105 transition-transform duration-300"
                        />
                        <span
                            class="absolute top-0 left-[-150%] w-1/2 h-full
                                bg-white/20
                                transform -skew-x-12
                                group-hover:left-[150%]
                                transition-all duration-700 ease-out"
                        ></span>
                    </div>
                    <div className="border-t border-[#ABB2BF]">
                        <div className="flex p-2 items-center gap-2 flex-wrap text-[#ABB2BF]">
                            <span>HTML</span>
                            <span>CSS</span>
                            <span>JavaScript</span>
                            <span>HTML</span>
                            <span>JavaScript</span>
                            <span>CSS</span>
                        </div>
                    </div>
                    <div className="p-4 border-t border-[#ABB2BF]">
                        <div>
                            <h3 className="text-2xl font-medium">
                                AI Photo Editing
                            </h3>
                            <p className="py-4 text-[#ABB2BF]">
                                An AI-powered tool for enhancing and retouching
                                photos.
                            </p>
                        </div>
                        <div className="flex gap-4">
                            <ButtonPrimary text="Live <~>" />
                            <ButtonSecondary text="Source >=" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Project;

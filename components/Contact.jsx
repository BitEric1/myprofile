"use client";
import Image from "next/image";
import { useState } from "react";
import card from "../public/card.svg";
import discord from "../public/discord.svg";
import mail from "../public/mai.svg";
import { ButtonPrimary } from "./Button";
import ContactModal from "./ContactModal";

const Contact = () => {
    const [showContactModal, setShowContactModal] = useState(false);
    return (
        <div id="contact" className="py-[110px]">
            <div className="flex items-center gap-4">
                <h2 className="text-[32px] font-medium">
                    <span className="text-[#C778DD]">#</span>contact
                </h2>
                <div className="w-[200px] h-px bg-[#C778DD]"></div>
            </div>
            <div className="mt-[45px] flex justify-between">
                <div>
                    <p className="w-[505px] font-medium">
                        I’m interested in freelance opportunities. However, if
                        you have other request or question, don’t hesitate to
                        contact me
                    </p>
                    <div className="mt-6">
                        <ButtonPrimary
                            text="Get in touch"
                            isButton={true}
                            className="mt-6"
                            onClick={() => setShowContactModal(true)}
                        />
                    </div>
                </div>
                <div className="flex gap-4 shrink">
                    <div className="w-[264px] border border-[#ABB2BF] mb-6">
                        <div className="p-2 border-b border-[#ABB2BF] bg-[#1E1E1E]">
                            <h3 className="font-semibold">Support me here</h3>
                        </div>
                        <div className="p-2">
                            <ul className="flex flex-wrap gap-2">
                                <li className="flex items-center gap-[5px]">
                                    <Image
                                        src={card}
                                        alt="Card"
                                        width={32}
                                        height={32}
                                    />
                                    <span className="ml-2">9210320059999</span>
                                </li>
                                <li className="flex items-center gap-[5px] mt-2.5">
                                    - MB Bank^^
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="w-[264px] border border-[#ABB2BF] mb-6">
                        <div className="p-2 border-b border-[#ABB2BF] bg-[#1E1E1E]">
                            <h3 className="font-semibold">Message me here</h3>
                        </div>
                        <div className="p-2">
                            <ul className="flex flex-wrap gap-2">
                                <li className="flex items-center gap-[5px]">
                                    <Image
                                        src={discord}
                                        alt="Discord"
                                        width={32}
                                        height={32}
                                    />
                                    <span className="ml-2">!BitEric1</span>
                                </li>
                                <li className="flex items-center gap-[5px]">
                                    <Image
                                        src={mail}
                                        alt="Mail"
                                        width={32}
                                        height={32}
                                    />
                                    <span className="ml-2">
                                        hoangbit185@gmail.com
                                    </span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
            {showContactModal && (
                <ContactModal
                    show={showContactModal}
                    onClose={() => setShowContactModal(false)}
                />
            )}
        </div>
    );
};

export default Contact;

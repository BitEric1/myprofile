"use client";
import { useEffect } from "react";
import { ButtonPrimary, ButtonSecondary } from "./Button";

const ContactModal = ({ show, onClose }) => {
    useEffect(() => {
        if (!show) return;

        const scrollBarWidth =
            window.innerWidth - document.documentElement.clientWidth;

        const prevOverflow = document.body.style.overflow;
        const prevPaddingRight = document.body.style.paddingRight;
        document.body.style.overflow = "hidden";
        document.body.style.paddingRight = `${scrollBarWidth}px`;

        const handleEsc = (e) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", handleEsc);

        return () => {
            window.removeEventListener("keydown", handleEsc);
            document.body.style.overflow = prevOverflow || "";
            document.body.style.paddingRight = prevPaddingRight || "";
        };
    }, [show, onClose]);

    if (!show) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center"
            aria-modal="true"
            role="dialog"
        >
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                onClick={onClose}
            />

            <div
                className="relative bg-[#282C33] w-[600px] p-8 flex flex-col gap-6 z-10"
                onClick={(e) => e.stopPropagation()}
            >
                <h2 className="text-xl font-semibold mb-2">Contact Me</h2>

                <div className="flex items-start gap-4">
                    <input
                        type="text"
                        name="name"
                        id="name"
                        placeholder="Name"
                        className="p-2 border border-[#ABB2BF] bg-transparent"
                        autoComplete="off"
                    />
                    <input
                        type="email"
                        name="email"
                        id="email"
                        placeholder="Email"
                        className="w-full p-2 border border-[#ABB2BF] bg-transparent"
                        autoComplete="off"
                    />
                </div>

                <div>
                    <input
                        type="text"
                        name="title"
                        id="title"
                        placeholder="Title"
                        className="w-full p-2 border border-[#ABB2BF] bg-transparent"
                        autoComplete="off"
                    />
                </div>

                <div>
                    <textarea
                        name="content"
                        id="content"
                        placeholder="Message"
                        className="w-full h-32 resize-none p-2 border border-[#ABB2BF] bg-transparent"
                    />
                </div>

                <div className="flex items-center gap-4 justify-end">
                    <ButtonSecondary
                        text="Cancel"
                        isButton={true}
                        onClick={onClose}
                    />
                    <ButtonPrimary
                        text="Send"
                        isButton={true}
                        onClick={() => {
                            // xử lý gửi ở đây (ví dụ validate + call API)
                            // sau khi gửi xong có thể đóng modal:
                            onClose();
                        }}
                    />
                </div>
            </div>
        </div>
    );
};

export default ContactModal;

import Image from "next/image";
import logo from "../public/logo.svg";

export const Logo = () => {
    return (
        <div>
            <a href="" className="flex items-center gap-2">
                <Image src={logo} alt="Logo" />
                <h1 className="font-bold nomarl">BitEric</h1>
            </a>
        </div>
    );
};

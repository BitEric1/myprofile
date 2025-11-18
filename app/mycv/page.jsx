import Image from "next/image";
import address from "../../public/address.svg";
import github from "../../public/github.svg";
import linkedin from "../../public/linkedin.svg";
import logo from "../../public/logo.svg";
import mail from "../../public/mai.svg";
import phone from "../../public/phone.svg";

const MyCV = () => {
    const data = [
        {
            icon: github,
            title: "BitEric1",
            link: "https://github.com/BitEric1",
        },
        {
            icon: address,
            title: "Van Lang, Lang Son, VN",
        },
        {
            icon: mail,
            title: "hoangbit185@gmail.com",
        },
        {
            icon: linkedin,
            title: "Bit Eric",
            link: "https://www.linkedin.com/in/eric-bit-27369430b/",
        },
        {
            icon: phone,
            title: "+84 336 990 472",
        },
    ];
    return (
        <div>
            <div>
                <div>
                    <Image src={logo} alt="Logo" width={100} height={100} />
                    <h1>BIT ERIC</h1>
                </div>
                <p>Front-end developer</p>
            </div>
            <div className="grid">
                {data.map((item, index) => (
                    <div
                        key={index}
                        className="py-1 px-1.5 flex items-center gap-1 border-[0.5px] border-[#ABB2BF]"
                    >
                        <Image
                            src={item.icon}
                            alt={item.title}
                            width={20}
                            height={20}
                        />
                        {item.link ? (
                            <a
                                href={item.link}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {item.title}
                            </a>
                        ) : (
                            <span>{item.title}</span>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MyCV;

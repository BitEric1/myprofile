import Image from "next/image";
import quote from "../public/quote.svg";
const Quote = () => {
    return (
        <div className="relative mt-28 p-8 w-[720px] mx-auto border border-[#ABB2BF] text-center">
            <div className="p-2 absolute top-[-20%] left-[4%] bg-[#282C33]">
                <Image src={quote} alt="Quote" width={26} height={21} />
            </div>
            <p className="font-medium text-2xl">
                With great power comes great electricity bill
            </p>
            <div className="p-2 absolute bottom-[-20%] right-[4%] bg-[#282C33]">
                <Image src={quote} alt="Quote" width={26} height={21} />
            </div>
            <div className="p-4 border border-[#ABB2BF] border-t-0 w-[162px] absolute top-full right-0">
                <h2>- Mr. Eric</h2>
            </div>
        </div>
    );
};

export default Quote;

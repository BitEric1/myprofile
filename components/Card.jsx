const Card = ({ data }) => {
    return (
        <div className="w-56 border border-[#ABB2BF] mb-6">
            <div className="p-2 border-b border-[#ABB2BF] bg-[#1E1E1E]">
                <h3>{data.name}</h3>
            </div>
            <div className="p-2">
                <ul className="flex flex-wrap gap-2">
                    {data.items.map((item, index) => (
                        <li key={index}>{item}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default Card;

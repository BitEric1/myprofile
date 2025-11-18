const Dot = ({ row, width, height }) => {
    return (
        <div className="w-full h-full flex flex-col justify-between flex-1">
            {Array.from({ length: row }).map((_, rowIndex) => (
                <div
                    key={rowIndex}
                    className="w-full flex items-stretch justify-between"
                >
                    {Array.from({ length: row }).map((_, colIndex) => (
                        <div
                            key={colIndex}
                            className="w-1 h-1 rounded-full bg-[#ABB2BF]"
                        ></div>
                    ))}
                </div>
            ))}
        </div>
    );
};
export default Dot;

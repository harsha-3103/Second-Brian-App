export const TagBoxes = ({
    word
} : {
    word: string
}) => {
    return(
        <div className="bg-[#E6E6FA] text-xl text-[#4E4EDC] rounded-md p-2">
            #{word}
        </div>
    )
}
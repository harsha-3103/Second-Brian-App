export const ShareBrainModal = ({
    url, 
    onClose
}: {
    url: string,
    onClose: () => void
}) => {

    async function copyToClipBoard(){
        await navigator.clipboard.writeText(url);
        alert("Link copied");
        onClose();
    }

    return(
        <div className="modal-overlay" onClick={onClose}>
            <div className="bg-gray-200 p-10 rounded-xl flex flex-col items-center justify-center gap-[30px]" onClick={e => e.stopPropagation()}>
                <span className="text-4xl font-semibold">Copy Link</span>
                <div className="flex gap-[10px]">   
                    <div className="bg-white border flex justify-between items-center rounded-lg gap-[10px] p-1">
                        <span className="text-lg text-center">{url}</span>
                    </div>
                    <button className="border" onClick={copyToClipBoard}>
                        <img src="https://static.vecteezy.com/system/resources/previews/045/948/611/non_2x/copy-button-icon-design-visually-perfect-vector.jpg" className="h-[40px] w-[40px]" />
                    </button>
                </div> 
                <button className="text-lg font-semibold bg-white p-2 rounded-md" onClick={onClose}>Cancel</button>
            </div>
        </div>
    )
}
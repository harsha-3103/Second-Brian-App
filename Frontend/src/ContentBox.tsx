import { useState } from "react";
import { TagBoxes } from "./TagBoxes";
import type { Content } from "./type";
import { EditOverlay } from "./editOverlay";
import { TweetCard } from "./TweetCard";

type Items = {
    image: string,
    title: string
}
export const ContentBox = ({
    arr,
    content,
    deletefunc
} : {
    arr: Items[],
    content: Content,
    deletefunc: ()=> void
}) => {

    
    const [showEditModal, setShowEditModal] = useState(false);

    const tagArray = content.tags.split(",").map(t => t.trim()).filter(Boolean)

    function getYoutubeThumbnail(url: string): string | null {
        const match = url.match(
            /(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/
        );
        return match ? `https://img.youtube.com/vi/${match[1]}/hqdefault.jpg` : null;
    }

    function RenderTags(){
        return(
            <div className="flex gap-[10px] mt-3">
                {tagArray.map(tag => <TagBoxes
                    key={tag}
                    word={tag}
                />)}
            </div>
        )
    }

    const renderContent = () => {
        switch(content.type){
            case "Tweets":
                return <TweetCard content={content} />

            case "Videos":
                const thumbnail = getYoutubeThumbnail(content.link)
                return(
                    <div className="flex flex-col gap-[20px] justify-center mt-">
                        <span className="text-xl">{content.title}</span>
                        {thumbnail 
                        ? <a href={content.link} target="_blank" className="my-3"><img src={thumbnail} className="w-full rounded-lg" /></a>
                        : <p className="text-gray-400"> Invalid Youtube Url</p>
                        }
                        <RenderTags/>
                    </div>
                )

            case "Documents":
                const desc = content.description.split(",").map(d => d.trim());
                return(
                    <div className="flex flex-col gap-[20px] justify-center">
                        <span className="text-xl mt-3 mb-3">{content.title}</span>
                        <ul>
                            {desc.map(b => <li key={b}>• {b}</li>)}
                        </ul>
                        <a href={content.link} className="text-blue-400 underline">Go to Document</a>
                        <RenderTags/>
                    </div>
                )

            case "Links":
                return(
                    <div className="flex flex-col gap-[20px] justify-center">
                        <span className="text-xl mt-5">{content.title}</span>
                        <p className="text-md">{content.description}</p>
                        <a href={content.link} className="text-blue-400 underline">Go to Link</a>
                        <RenderTags/>
                    </div>
                )
        }
    }

    return(
        <div className="w-[450px] min-h-[500px] bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col gap-[20px] p-5">
            <div className="flex justify-between items-center">
                <div className="flex justify-center items-center gap-[20px]">
                    <img src={
                        content.type === "Tweets" ? arr[1].image :
                        content.type === "Videos" ? arr[2].image :
                        content.type === "Documents" ? arr[3].image :
                        content.type === "Links" ? arr[4].image : 
                        ""
                    } className="h-[25px] w-[25px]" />
                    <span className="text-2xl font-semibold">
                        {content.heading}
                    </span>
                </div>
                <div className="flex justify-center items-center gap-[25px]">
                    <button onClick={() => setShowEditModal(true)}>
                        <img src="https://www.freeiconspng.com/thumbs/edit-icon-png/edit-new-icon-22.png" className="h-[25px] w-[25px]" />
                    </button>

                    {showEditModal && (
                        <EditOverlay
                            onClose={() => setShowEditModal(false)}
                            obj={content}
                        />
                    )}

                    <button className='cursor-pointer' onClick={() => {deletefunc()}}>
                        <img src="https://cdn-icons-png.flaticon.com/512/709/709519.png" className="h-[25px] w-[25px]"/>
                    </button>
                </div>
            </div>

            <div>
                {renderContent()}
            </div>

            <div>
                <span>Added on {content.date}</span>
            </div>        
        </div>
    )
}
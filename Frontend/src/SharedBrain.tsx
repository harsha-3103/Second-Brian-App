import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { Content } from "./type";
import { ContentBox } from "./ContentBox";
import { SidebarItems } from "./SidebarItems";
import { TagBoxes } from "./TagBoxes";

export default function SharedBrain(){

    const { shareId, tab } = useParams();

    const [sharedData, setSharedData] = useState<Content[] | string[]>([]);
    const [dataPresent, setDataPresent] = useState(false);
    const [username, setUsername] = useState("");

    useEffect(() => {
        async function FetchShared(){
            const response = await fetch(`http://localhost:3000/share/${shareId}/${tab}`, {
                method: "GET"
            })

            const data = await response.json();

            setUsername(data.username);

            if(response.ok){
                if(data.content.length !== 0){
                    setDataPresent(true);
                    setSharedData(data.content);
                }
            }
            else{
                console.log("error");
            }
        }    
        
        FetchShared();

    }, [shareId, tab])

    return(
        <>
            {dataPresent
                ?   tab ==="Tags" 
                    ?   <div className="flex flex-col justify-center items-center">
                            <div className="p-10">
                                <span className="text-4xl font-semibold">
                                    {username}'s Tags
                                </span>
                            </div>
                            <div className="flex gap-[25px]">
                                {(sharedData as string[]).map(t => <TagBoxes
                                    key={t}
                                    word={t}
                                />)}
                            </div>
                        </div>
                    :   <div>
                            <div>
                                <span>{username}'s {tab === "Home" ? "Notes" : tab}</span>
                            </div>
                            <div className="grid grid-cols-3 gap-[60px] p-10">
                                {(sharedData as Content[]).map((d, i) => (
                                    <ContentBox
                                    key={i}
                                    arr={SidebarItems}
                                    content={d}
                                    deletefunc={() => {}}
                                    />
                                ))}
                            </div>
                        </div>
                     
                : <div className="h-screen flex justify-center items-center">
                    <span className="text-5xl font-bold">NO CONTENT AVAILABLE</span>
                  </div>
            }
        </>   
    )
}
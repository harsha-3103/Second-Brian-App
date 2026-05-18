import type { Content } from "./type";
import { TagBoxes } from "./TagBoxes";
import { TwitterTweetEmbed } from "react-twitter-embed";

export const TweetCard = ({
    content
}:
{
    content: Content
}) => {

    const tagArray = content.tags.split(",").map(t => t.trim()).filter(Boolean);

    function getTweetId(url: string) {
        return url.split("/status/")[1]?.split("?")[0];
    }

    

    return(
        <div className="flex flex-col gap-[20px] justify-center">
            <span className="mt-3 text-xl">{content.title}</span>
            <div className="flex flex-col gap-4">
                <TwitterTweetEmbed
                    tweetId={getTweetId(content.link)}
                />
            </div>
            <div className="flex gap-2 flex-wrap mt-3">
                {tagArray.map(tag => (
                    <TagBoxes
                        key={tag}
                        word={tag}
                    />
                ))}
            </div>
        </div>    
    )
}
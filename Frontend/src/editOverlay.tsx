import { useState } from "react"
import type { Content } from "./type"
import { useFetchContent } from "./fetchContent"


export const EditOverlay = ({
    onClose,
    obj
}: {
    onClose: () => void,
    obj: Content
}) => {

    const fetchContent = useFetchContent();

    const [Newform, setNewForm]= useState<Content>({
        type: obj.type,
        heading: obj.heading,
        title: obj.title,
        description: obj.description,
        link: obj.link,
        tags: obj.tags,
        date: obj.date
    })

    async function handleSave(){
        try{
            const hasChanged = 
                Newform.type !== obj.type ||
                Newform.heading !== obj.heading ||
                Newform.title !== obj.title ||
                Newform.description !== obj.description ||
                Newform.link !== obj.link ||
                Newform.tags !== obj.tags;

            if(!hasChanged){
                alert("No changes made");
                return;
            }

            const date = new Date();
            const formattedDate = `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1).toString().padStart(2, '0')}/${date.getFullYear()}`;
            const updatedForm = { ...Newform, date: formattedDate };

            const response = await fetch(`http://localhost:3000/edit/${obj._id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": localStorage.getItem("token") ?? ""
                },
                body: JSON.stringify(updatedForm)
            })

            const data = await response.json();

            if(response.ok){
                alert("Content updated");
                onClose();
                fetchContent();
            }
            else{
                console.log(data.message);
                alert("something went wrong, check console for more info")
            }
        } catch(err){
            console.log(err);
        }   

    }

    return(

        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-box" onClick={e => e.stopPropagation()}>
                <h2>Edit Content</h2>

                <label>TYPE</label>
                <select value={Newform.type} onChange={e => setNewForm({...Newform, type: e.target.value as Content["type"]})}>
                        <option value="Tweets">Tweet</option>
                        <option value="Videos">Video</option>
                        <option value="Documents">Document</option>
                        <option value="Links">Link</option>
                </select>

                <label>Heading</label>
                <input
                    placeholder="Enter heading"
                    value={Newform.heading}
                    onChange={e => setNewForm({...Newform, heading: e.target.value})}
                />

                <label>Title</label>
                <input
                    placeholder="Enter title"
                    value={Newform.title}
                    onChange={e => setNewForm({...Newform, title: e.target.value})}
                />

                <label>Description (for Documents seperate with comma)</label>
                <input
                    placeholder="Description"
                    value={Newform.description}
                    onChange={e => setNewForm({...Newform, description: e.target.value})}
                />

                <label>Link</label>
                <input
                    placeholder="https://..."
                    value={Newform.link}
                    onChange={e => setNewForm({...Newform, link: e.target.value})}
                />

                <label>Tags (comma seperated)</label>
                <input
                    placeholder="Tags"
                    value={Newform.tags}
                    onChange={e => setNewForm({...Newform, tags: e.target.value})}
                />

                <div className="modal-actions">
                    <button onClick={onClose}>Cancel</button>
                    <button onClick={handleSave}>Save</button>
                </div>

            </div>
        </div>
    )
}
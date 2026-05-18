import { useState } from "react";
import { useTabContent } from "./contextapi";
import type { Content } from "./type";

export default function AddContentModal({onClose, onAdd} : {onClose: () => void, onAdd: (content: Content) => void}) {
    
    const {Tab} = useTabContent();
    
    const [form, setForm]= useState<Content>({
        type: Tab === "Home" ? "Tweets" : Tab as Content["type"],
        heading: "",
        title: "",
        description:"",
        link: "",
        tags: "",
        date: ""
    })

    const handleAdd = () => {
        if(!form.type || !form.heading.trim() || !form.link) return;
        const date = new Date();
        const formattedDate = `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1).toString().padStart(2, '0')}/${date.getFullYear()}`;
        form.date = formattedDate;
        onAdd(form)
    }
    
    return(
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-box" onClick={e => e.stopPropagation()}>
                <h2>Add Content</h2>

                <label>TYPE</label>
                <select value={form.type} onChange={e => setForm({...form, type: e.target.value as Content["type"]})}>
                    {Tab === "Home" 
                    ? <>
                        <option value="Tweets">Tweet</option>
                        <option value="Videos">Video</option>
                        <option value="Documents">Document</option>
                        <option value="Links">Link</option>
                      </>
                    : <option value={Tab}>{Tab}</option>}
                </select>

                <label>Heading</label>
                <input
                    placeholder="Enter heading"
                    value={form.heading}
                    onChange={e => setForm({...form, heading: e.target.value})}
                />

                <label>Title</label>
                <input
                    placeholder="Enter title"
                    value={form.title}
                    onChange={e => setForm({...form, title: e.target.value})}
                />

                <label>Description (for Documents seperate with comma)</label>
                <input
                    placeholder="Description"
                    value={form.description}
                    onChange={e => setForm({...form, description: e.target.value})}
                />

                <label>Link</label>
                <input
                    placeholder="https://..."
                    value={form.link}
                    onChange={e => setForm({...form, link: e.target.value})}
                />

                <label>Tags (comma seperated)</label>
                <input
                    placeholder="Tags"
                    value={form.tags}
                    onChange={e => setForm({...form, tags: e.target.value})}
                />

                <div className="modal-actions">
                    <button onClick={onClose}>Cancel</button>
                    <button onClick={handleAdd}>Add</button>
                </div>

            </div>
        </div>
    )
}
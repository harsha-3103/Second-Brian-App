import { useState } from "react";
import { SidebarItems } from './SidebarItems';
import plusIcon from './assets/plus-icon.png'
import openSidebarLogo from "./assets/open-sidebar.png"
import { ContentBox } from './ContentBox';
import AddContentModal from './AddContentModal';
import { useHandleAddContent } from './HandleAddContent';
import { useDeleteItem } from './deleteItem';
import { useDataContent, useSidebarContent, useTabContent } from "./contextapi";
import { TagBoxes } from "./TagBoxes";
import type { Content } from "./type";
import { ShareBrainModal } from "./ShareBrainModal";
import { SidebarIconsOnlyComponent } from "./SidebarIconsOnlyComponent";


export const BodyComponent = () => {

    const {isSidebarOpen, setIsSidebarOpen} = useSidebarContent();
    const {Tab} = useTabContent();
    const {data} = useDataContent();
    const [showModal, setShowModal] = useState(false);
    const deleteItem = useDeleteItem();
    const HandleAddContent = useHandleAddContent();
    const[showShareModal, setShowShareModal] = useState(false);
    const [shareURL, setShareURL] = useState("");

    const allTags = [... new Set(data.flatMap(d => d.tags ? d.tags.split(",") : []))]; // new Set -> avoids duplicates

    const content: Content[] = data.filter(d => d.type === Tab);

    async function ShareBrain(){
      try{

        const response = await fetch("http://localhost:3000/share", {
          method: "POST",
          headers: {
            "Authorization": localStorage.getItem("token") ?? ""
          }
        })

        const data = await response.json();

        const url = `http://localhost:5173/share/${data.shareId}/${Tab}`;

        setShareURL(url);

        setShowShareModal(true);

      }catch(err){
        console.log(err);
      }
    }

    return(
      <>
        {Tab === "Tags" 
          ? <div className="w-full bg-gray-100 h-full flex flex-col gap-[50px] py-15 px-10">
                <div className="flex  justify-between items-center pr-20">
                  <span className='text-4xl font-bold'>
                    All Tags
                  </span>
                  <button onClick={ShareBrain} className='w-[200px] p-2 px-5 bg-[#E6E6FA] flex justify-between items-center rounded-xl'>
                      <img src="https://img.icons8.com/?size=50&id=3447&format=png" className='h-[30px] w-[30px]'/>
                      <span className='text-xl font-semibold text-[#4E4EDC]'>Share Brain</span>
                  </button>

                  {showShareModal && (
                    <ShareBrainModal
                      onClose={() => setShowShareModal(false)}
                      url={shareURL}
                    />
                  )}

                </div>
              <div className="flex gap-[25px]">
                {allTags.map(t => <TagBoxes
                    key={t}
                    word={t}
                  />)}
              </div>
            </div>

          : <div className="flex w-full">
              <div className={`w-[100px] bg-white h-screen z-50 fixed flex flex-col items-center justify-start gap-20 pt-15 transition-all delay-300 ${isSidebarOpen ? "translate-y-[-1000px] duration-0 delay-0" : "translate-y-0 duration-200"}`}>
                  <button onClick={() => setIsSidebarOpen(true)} className="p-[6px] text-xl rounded-lg bg-gray-200">
                    <img src={openSidebarLogo} className="h-[30px] w-[30px]" />
                  </button>
                  <SidebarIconsOnlyComponent/>
              </div>  
              <div className={`w-full bg-gray-100 h-screen flex flex-col transition-all duration-300 ${isSidebarOpen ? "ml-[430px]" : "ml-[100px]"}`}>
                <div className= {`w-full px-10 py-15 flex justify-between items-center transition-all ${isSidebarOpen ? "pl-17 pr-17 duration-300" : "pl-30 pr-30 duration-300"}`}>
                  <span className='text-4xl font-bold'>
                    {Tab === "Home" ? "All Notes" : `All ${Tab}`}
                  </span>
                  <div className='flex gap-[25px]'>
                    <button onClick={ShareBrain} className='w-[200px] p-2 px-5 bg-[#E6E6FA] flex justify-between items-center rounded-xl'>
                      <img src="https://img.icons8.com/?size=50&id=3447&format=png" className='h-[30px] w-[30px]'/>
                      <span className='text-xl font-semibold text-[#4E4EDC]'>Share Brain</span>
                    </button>

                    {showShareModal && (
                      <ShareBrainModal
                        onClose={() => setShowShareModal(false)}
                        url={shareURL}
                      />
                    )}

                    <button onClick={() => setShowModal(true)} className='w-[200px] p-2 px-5 bg-[#6B46E0] flex justify-between items-center rounded-xl'>
                      <img src={plusIcon} className='h-[30px] w-[30px]'/>
                      <span className='text-xl font-semibold text-white'>Add Content</span>
                    </button>

                    {showModal && ( //if showModal = true , only then AddContentModal is rendered
                      <AddContentModal
                        onClose={() => setShowModal(false)}
                        onAdd={(content) => { // since in AddContentModal.tsx, the HandleAdd function is calling OnAdd(form), so here the parameter (content) is just a placeholder.
                          HandleAddContent({
                            newItem: content,
                            setShowModal
                          })
                        }}
                      />
                    )}
                  </div>
                </div>

                <div className='grid grid-cols-3 gap-[60px] px-10 justify-items-center'>
                  {Tab === "Home" 
                    ? data.map((d, i) => <ContentBox
                        key={i}
                        arr={SidebarItems}
                        content={d}
                        deletefunc={() => {deleteItem(d)}}
                      />)
                    : content.map((c, i) => <ContentBox
                        key={i}
                        arr={SidebarItems}
                        content={c}
                        deletefunc={() => {deleteItem(c)}}
                      />)
                  }
                </div>
              </div>
            </div>  
        }
      </>
    )
}
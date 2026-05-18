import { useTabContent } from "./contextapi"
import { SidebarItems } from "./SidebarItems"

export const SidebarIconsOnlyComponent = () => {

    const {Tab, setTab} = useTabContent();

    return(
        <div className="flex flex-col gap-12">
            {SidebarItems.map(item => (
                <button key={item.title} onClick={() => setTab(item.title)} className={`bg-white p-1 rounded-lg ${Tab === item.title ? "bg-gray-200" : ""}`}>
                    <img src={item.image} className="w-[30px] h-[30px] rounded-md m-0.5px]"/>
                </button>
            ))}
        </div>
    )
}
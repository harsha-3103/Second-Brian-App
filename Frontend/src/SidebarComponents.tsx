import { useTabContent, type Tab } from "./contextapi";

type Item = {
    image: string;
    title: Tab
}


const Component = ({image, title} : Item) => {

    const {Tab, setTab} = useTabContent();

    return(
        <div className={`w-full flex justify-between items-center p-[10px] rounded-lg hover:cursor-pointer ${Tab === title ? "bg-gray-200" : "bg-white"}`} onClick={() => {setTab(title)}}>
            <img src={image} className="h-[30px] w-[30px]"/>
            <span className="text-2xl font-semibold">{title}</span>
        </div>
    )
}

export const SidebarComponents = ({arr} : {arr : Item[]}) => {
    return(
        <div className="flex flex-col justify-center items-center gap-[30px] w-[225px]">
            {arr.map((item: Item, index) => <Component
                key={index}
                image = {item.image}
                title = {item.title}
            />)}
        </div>
    )
}
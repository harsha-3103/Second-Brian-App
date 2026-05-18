import { SidebarItems } from "./SidebarItems";
import { SidebarComponents } from "./SidebarComponents";
import { useSidebarContent } from "./contextapi";

export function Sidebar(){

  const {isSidebarOpen, setIsSidebarOpen} = useSidebarContent();

  return(
    <div className={`fixed bg-white h-screen z-100 w-[400px] flex flex-col justify-start items-center transition duration-300 ${isSidebarOpen ? "translate-x-0" : "-translate-x-[400px]"}`}>
      <button onClick={() => setIsSidebarOpen(false)} className="bg-gray-200 rounded-l-md px-3 py-1 text-xl ml-auto">
      <img src="https://www.svgrepo.com/show/408883/hide-sidebar-horiz.svg" className="w-[30px] h-[30px]" />
      </button>
      <div className='flex justify-center items-center gap-[15px] p-2 mb-15 mt-5'>
        <img src="https://cdn-icons-png.freepik.com/512/31/31603.png" className='h-[35px] w-[35px]'/>
        <span className='text-4xl font-bold'>Second Brain</span>
      </div>
      <SidebarComponents arr={SidebarItems}/>
    </div>
  )
}
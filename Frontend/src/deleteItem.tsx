import type { Content } from "./type";
import { useDataContent } from "./contextapi";

export function useDeleteItem(){
    
    const {setData} = useDataContent();

    async function DeleteItem(item: Content){
      try{
        const response = await fetch("http://localhost:3000/del", {
          method: "DELETE",
          headers: {
              "Content-Type": "application/json",
              "Authorization": localStorage.getItem("token") ?? ""
          },
          body: JSON.stringify({
            ...item
          })
        })

        const data = await response.json();

        if(response.ok){
          setData(prev => prev.filter(x => x.link !== item.link));
        }
        else{
          console.log(`${data.message}, ${data.error}`)
        }
      }catch(err){
        console.log(err);
      }
    }
    
    return DeleteItem;
}
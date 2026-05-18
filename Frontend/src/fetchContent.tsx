import type { Content } from "./type";
import { useDataContent } from "./contextapi";

export function useFetchContent(){
    
    const {setData} = useDataContent();
    
    async function fetchContent(){
      try{
        const response = await fetch("http://localhost:3000/fetch", {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              "Authorization": localStorage.getItem("token") ?? ""
            }
        })

        if(!response.ok) return; 

        const data: Content[] = await response.json(); //no need to do (Content[] | undefined) because response.json() will either return parsed data or throw an error
        setData(data);

      }catch(err){
        console.log(err);
      }
    }
    
    return fetchContent; // instead of return fetchContent() which calls the function immediately, this approach return the fucntion itself so we that can call it whenever we want. 
}
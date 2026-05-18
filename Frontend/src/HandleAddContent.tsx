import type { Content } from "./type";
import { useFetchContent } from "./fetchContent";
import type { Dispatch, SetStateAction } from "react";

export function useHandleAddContent(){

    const fetchContent = useFetchContent();
    
    async function HandleAddContent({
          newItem,
          setShowModal
      }:
      {
          newItem: Content,
          setShowModal: Dispatch<SetStateAction<boolean>>
      }){
      try{ 
        const response = await fetch("http://localhost:3000/add", {
          method: "POST",
          headers: {
              "Content-Type": "application/json",
              "Authorization": localStorage.getItem("token") ?? ""
          },
          body: JSON.stringify({
            ...newItem
          })
        })

        const data = await response.json();

        if (response.status === 200) {
          console.log(data.message); // "Content Created"
          fetchContent();
          setShowModal(false);
          return;
        }

        // Validation error
        if (response.status === 400) {
          console.log("Validation Errors:", data.error);

          // Example:
          data.error.forEach((err: any) => {
            console.log(err.path[0], err.message);
          });

          return;
        }

        // Unauthorized
        if (response.status === 401) {
          console.log("User not authenticated");
          return;
        }

        // Server error
        if (response.status === 500) {
          console.log("Server failed");
          return;
        }
      } catch(err){
        console.log(`Network Error: ${err}`)
      } 
    }
    
    return HandleAddContent;
}
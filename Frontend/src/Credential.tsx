import { usePageContent } from "./contextapi";
import { useFetchContent } from "./fetchContent";
import { useRef} from "react";

function SignupSignin(){

    const {page, setPage} = usePageContent();

return(
    <div className={`flex flex-col gap-[40px] w-[250px] ${page === "Initial" ? "" : "hidden"}`}>
    <button className='text-xl rounded-lg bg-[#7770d5] p-3' onClick={() => {
        setPage("Signup")
    }}>
        Signup
    </button>
    <button className='text-xl rounded-lg bg-[#7770d5] p-3' onClick={() => {
        setPage("Signin")
    }}>
        Signin
    </button>
    </div>
)
}

type SignupForm = {
username: string;
email: string;
password: string;
};

function Signup(){

    const {page, setPage} = usePageContent();
    const SignupRef = useRef<SignupForm>({} as SignupForm); // the "as" part guarantess to typescript that the values filled in will satisfy the type


    async function UserSignup(){
    const { username, password, email } = SignupRef.current;

    if (!username || !password || !email) {
        alert("All fields are required");
        return;
    }

    const response = await fetch("http://localhost:3000/signup", {
        method: "POST",
        headers: {
        "Content-Type": "application/json"
        },
        body: JSON.stringify({
        username,
        password,
        email
        })
    })

    const data = await response.json();

    if(response.ok){
        setPage("Initial")
        alert("User created successfully");
    }
    else{
        setPage("Initial")
        alert(data.message);
    }
    }

    return( 
    <div className={`flex flex-col justify-center items-center gap-[25px] w-[250px] ${page === "Signup" ? "" : "hidden"}`}>
    <input placeholder='username' className='p-2 bg-gray-200 text-center rounded-lg' onChange={(e) => SignupRef.current.username = e.target.value}/>
    <input placeholder='password' className='p-2 bg-gray-200 text-center rounded-lg' onChange={(e) => SignupRef.current.password = e.target.value}/>
    <input type="email" placeholder='email' className='p-2 bg-gray-200 text-center rounded-lg' onChange={(e) => SignupRef.current.email = e.target.value}/>
    <button onClick={() => {UserSignup()}} className='text-lg rounded-lg py-2 px-4 bg-[#7770d5]'>Create User</button>
    <span className='text-center'>Already Signed Up?  <a className='text-red-800 cursor-pointer' onClick={() => {
        setPage("Signin")
    }}>Signin</a></span>
    <button onClick={() => {
        setPage("Initial")
    }} className='text-md p-2 rounded-md bg-gray-100 w-[150px]'>Back To Home</button>
    </div>
)
}

type SigninForm = {
username: string;
password: string;
};

function Signin(){

    const {page, setPage} = usePageContent();
    const SigninRef = useRef<SigninForm>({} as SigninForm);
    const fetchContent = useFetchContent();


    async function UserSignin(){
    const { username, password } = SigninRef.current;

    if(!username || !password){
    alert("All fields are required");
    return;
    }

    const response = await fetch("http://localhost:3000/signin", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        username,
        password
    })
    })

    const data = await response.json();

    if(response.ok){
    localStorage.setItem("token", data.token);
    setPage("App")
    fetchContent();
    alert("User Signed in");
    }
    else{
    setPage("Initial")
    alert(data.message);
    }
}

return(
    <div className={`flex flex-col justify-center items-center gap-[25px] w-[250px] ${page === "Signin" ? "" : "hidden"}`}>
    <input placeholder='username' className='text-xl p-2 bg-gray-200 text-center rounded-lg' onChange={(e) => SigninRef.current.username = e.target.value}/>
    <input placeholder='password' className='text-xl p-2 bg-gray-200 text-center rounded-lg' onChange={(e) => SigninRef.current.password = e.target.value}/>
    <button onClick={() => {UserSignin()}} className='text-xl mt-5 rounded-lg py-2 px-4 bg-[#7770d5]'>Sign in</button>
    <button onClick={() => {
        setPage("Initial");
    }} className='text-md p-2 rounded-md bg-gray-200'>Back To Home</button>
    </div>
)
}

export function PreAppComponents(){

    const {page} = usePageContent();

    return(
      <div className={`h-screen bg-[#554f92] flex justify-center items-center ${page === "App" ? "hidden" : ""}`}>
        <div className="bg-white p-10 rounded-xl">
            <SignupSignin/>
            <Signup/>
            <Signin/></div>    
      </div>
    )
}
import { useNavigate } from "react-router-dom";
function Welcome(){

    const navigator=useNavigate()
    return(
        <>
            <div className="min-h-screen flex items-center justify-center bg-gray-80">
                <div className="w-[400px] h-[800px] bg-gray-100 flex flex-col justify-end p-6 rounded-2xl">
               <div className="text-2xl font-semibold mb-2">
                 <h3 className="text-2xl font-semibold mb-2">WelCome To PopX</h3>
                <p className="text-gray-400 text-sm mb-6">
                    Lorem, ipsum dolor sit amet 
                    consectetur adipisicing elit</p>
                <button onClick={()=>navigator("/signUp")} className="w-full bg-[#6c25ff] text-white h-[50px] rounded-sm text-lg font-semibold cursor-pointer">Create Account</button><br />
                <button onClick={()=>navigator("/Login")} className="w-full bg-[#ceb9fa] text-black h-[50px] rounded-sm text-lg font-semibold mt-2 cursor-pointer">Already Registered? Login</button>
               </div>
            </div>
            </div>
            
        </>
    )
}

export default Welcome;


import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";


function Signup() {

    const [name,setName]=useState("");
    const [email,setEmail]=useState("")
  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gray-80">
        <div className="w-[400px] h-[800px] bg-gray-100 flex flex-col justify-start p-6 rounded-2xl">
          <div>
            <h1 className="font-semibold text-3xl">Create Your</h1>
            <h3 className="font-semibold text-3xl">PopX Account</h3>
            
          </div>
           <div className="relative mt-5">
            <input
              type="text"
              className="w-full border border-gray-300 rounded-md h-[50px] p-2"
              placeholder="Enter Full Name"
              onChange={(e)=>setName(e.target.value)}
            />
            <label className="absolute top-0 left-3 -translate-y-1/2 bg-gray-100 px-1.5 text-sm font-semibold text-gray-600 pointer-events-none transition-colors peer-focus:text-blue-500 mb-2">
              Full Name
            </label>
            <br />
          </div>
           <div className="relative mt-5">
            <input
              type="number"
              className="w-full border border-gray-300 rounded-md h-[50px] p-2"
              placeholder="Enter Number"
            />
            <label className="absolute top-0 left-3 -translate-y-1/2 bg-gray-100 px-1.5 text-sm font-semibold text-gray-600 pointer-events-none transition-colors peer-focus:text-blue-500 mb-2">
              Phone Number
            </label>
            <br />
          </div>
          <div className="relative mt-5">
            <input
              type="email"
              className="w-full border border-gray-300 rounded-md h-[50px] p-2"
              placeholder="Enter email address"
              onChange={(e)=>setEmail(e.target.value)}
            />
            <label className="absolute top-0 left-3 -translate-y-1/2 bg-gray-100 px-1.5 text-sm font-semibold text-gray-600 pointer-events-none transition-colors peer-focus:text-blue-500 mb-2">
              Email Address
            </label>
            <br />
          </div>
          <div className="relative mt-4">
            <input
              type="password"
              className="w-full border border-gray-300 rounded-md h-[50px] p-2"
              placeholder="Enter email password"
            />
            <label className="absolute top-0 left-3 -translate-y-1/2 bg-gray-100 px-1.5 text-sm font-semibold text-gray-600 pointer-events-none transition-colors peer-focus:text-blue-500">
              Password
            </label>
            <br />
          </div>
           <div className="relative mt-5">
            <input
              type="text"
              className="w-full border border-gray-300 rounded-md h-[50px] p-2"
              placeholder="Enter Company Name"
            />
            <label className="absolute top-0 left-3 -translate-y-1/2 bg-gray-100 px-1.5 text-sm font-semibold text-gray-600 pointer-events-none transition-colors peer-focus:text-blue-500 mb-2">
              Company Name
            </label>
            <br />
          </div>

            <div >
                <p className="mb-2">Are you an agency</p>
                <label className="flex items-center gap-2 ">
                    <input className="w-5 h-5 cursor-pointer" type="radio" name="radio" value="Yes" /> Yes
                    <input className="w-5 h-5 cursor-pointer" type="radio" name="radio" value="No" /> No
                </label>
                
            </div>
          
          <Link to={"/profile"} state={{name:name ,email:email}} className="mt-auto">
            <button className="w-full bg-[#6c25ff] text-black h-[50px] rounded-sm text-lg font-semibold mt-5 cursor-pointer bottom-4">
                <p className="font-bold text-white">Create Account</p>
            </button>
          </Link>
        </div>
      </div>
    </>
  );
}

export default Signup;

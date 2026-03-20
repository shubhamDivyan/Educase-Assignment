import { Link } from "react-router-dom";

function Login(){
    return(
        <>
         <div className="min-h-screen flex items-center justify-center bg-gray-80">
        <div className="w-[400px] h-[800px] bg-gray-100 flex flex-col justify-start p-6 rounded-2xl">
          <div>
            <h1 className="font-semibold text-3xl">Signin to your</h1>
            <h3 className="font-semibold text-3xl">PopX Account</h3>
            <p className="mt-1 mb-9">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam
              aspernatur mollitia natus.
            </p>
          </div>
          <div className="relative mt-4">
            <input
              type="email"
              className="w-full border border-gray-300 rounded-md h-[50px] p-2"
              placeholder="Enter email address"
            />
            <label className="absolute top-0 left-3 -translate-y-1/2 bg-gray-100 px-1.5 text-sm font-semibold text-gray-600 pointer-events-none transition-colors peer-focus:text-blue-500 mb-2">
              Email Address
            </label>{" "}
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
            </label>{" "}
            <br />
          </div>
          <Link to={"/profile"}>
            <button className="w-full bg-[#ceb9fa] text-black h-[50px] rounded-sm text-lg font-semibold mt-2 cursor-pointer">
                Login
            </button>
          </Link>
        </div>
      </div>
        </>
    )
}

export default Login;
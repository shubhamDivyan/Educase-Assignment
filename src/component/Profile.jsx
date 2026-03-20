// import {profile} from "../assets/profile"

import { useLocation } from "react-router-dom";

function Profile() {
  const location = useLocation();
  const data = location.state;
  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gray-80">
        <div className="w-[400px] h-[800px] bg-gray-100 flex flex-col border-1 ">
          <div className="bg-white m-0 h-[80px] rounded-t-2xl">
            <p className="text-[25px] p-6">Account Setting</p>
          </div>
          <div className="flex ml-6 mt-9 gap-7">
            <img
              src="https://images.unsplash.com/photo-1602233158242-3ba0ac4d2167?q=80&w=736&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="profile Image"
              className="w-[80px] h-[80px] rounded-[200px]"
            />
            <div className="mt-3">
              <p className="font-bold">{data.name}</p>
              <p>{data.email}</p>
            </div>
          </div>
          <p className="p-3 text-sm">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia
            tenetur consequuntur quis doloremque quaerat consectetur iusto,
           <hr className="border-dashed"/>
          </p>
        </div>
      </div>
    </>
  );
}

export default Profile;

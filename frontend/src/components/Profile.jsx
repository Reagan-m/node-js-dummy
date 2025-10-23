import { useContext, useEffect } from "react";
import { AuthContext } from "../context/Authcontext";
import { useNavigate } from "react-router-dom";

function Profile() {
  const { user, profile, logout } = useContext(AuthContext);
  const navigate = useNavigate();

useEffect(() => {
  const token = localStorage.getItem("token");
  if (token) {
    profile(); 
  }
}, []);

  console.log(user)
 
  if (!user) {
    return (
      <div className='bg-gray-200 p-10 m-10 text-center'>
        <h1 className='text-3xl text-red-600'>User not logged in</h1>

      </div>
    );
  }

  return (
    <div className='bg-gray-700 p-10 m-10'>
      <h1 className='text-3xl text-amber-700 grid grid-cols-2 pb-5 text-center'>Profile Page</h1>
      <p className='p-3 text-2xl'><b>NAME:</b> {user.name}</p>
      <p className='p-3 text-2xl'><b>EMAIL:</b> {user.email}</p>
      <button
        className='bg-blue-300 px-5 py-3 text-white rounded-2xl mr-4 mt-2.5'
        onClick={() => {
          logout();
          navigate('/login');
        }}
      >
        Logout
      </button>
       <button
        className='bg-blue-300 px-5 py-3 text-white rounded-2xl mr-4 mt-2.5'
        onClick={() => {
          logout();
          navigate('/product');
        }}
      >
       continue shopping
      </button>
    </div>
  );
}

export default Profile;

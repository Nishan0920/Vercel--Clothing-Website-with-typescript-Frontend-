import axios from "axios";
import React, { useState } from "react";


interface SigninCredentialsProp {
  email: string;
  password: string;
}
interface SigninProps {
  onClose: () => void;
  
}

const Signin:React.FC<SigninProps> = ({onClose}) => {
  const [credentials, setCredentials] = useState<SigninCredentialsProp>({ email: "", password: "" });

  const handleOnSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const response = await axios.post("https://vercel-clothing-website-with-typesc-psi.vercel.app/api/signin", {
        email: credentials.email,
        password: credentials.password
      });

      console.log("Login Successfully", response.data);

     
      const { token } = response.data; 
      
      if (token) {
        localStorage.setItem("token", token);
         alert("Welcome Back");
        onClose()
       
      }

    } catch (error: any) {
     
      const errorMsg = error.response?.data?.message || "Something went wrong";
      console.log("Cant Login:", errorMsg);
      alert(errorMsg);
    }
  };

  return (
    <div>
     
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900">Login to Account</h2>
        </div>

        <form onSubmit={handleOnSubmit} className="space-y-10">
          <div>
            <label className="block text-sm font-medium text-gray-700">Email Address</label>
            <input
              type="email"
              required
              className="w-full px-4 py-3 mt-1 border border-gray-300 rounded-xl focus:ring-2 focus:ring-slate-900 focus:border-transparent outline-none transition-all"
              placeholder="name@example.com"
              value={credentials.email}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCredentials({ ...credentials, email: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input
              type="password"
              required
              className="w-full px-4 py-3 mt-1 border border-gray-300 rounded-xl focus:ring-2 focus:ring-slate-900 focus:border-transparent outline-none transition-all"
              placeholder="••••••••"
              value={credentials.password}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCredentials({ ...credentials, password: e.target.value })}
            />
          </div>

          <button 
            type="submit" 
            className="w-full bg-slate-900 text-white py-3 rounded-xl font-semibold hover:bg-slate-800 transition-colors"
          >
            SignIn
          </button>
        </form>
      </div>
    </div>
  );
};

export default Signin;
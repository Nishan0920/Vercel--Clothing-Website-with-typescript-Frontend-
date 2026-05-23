import axios from "axios";
import React, { useState } from "react";
interface SignupCredentialsProp {
  email: string;
  password: string;
  name: string;
}
interface SignupProps {

  onSuccess : ()=> void
}
const Signup: React.FC<SignupProps> = ({ onSuccess}) => {
  const [credentials, setCredentials] = useState<SignupCredentialsProp>({
    name: "",
    email: "",
    password: "",
  });
  const handleOnSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const response = await axios.post("https://vercel-clothing-website-with-typesc-psi.vercel.app/api/signup", {
        name: credentials.name,
        email: credentials.email,
        password: credentials.password,
      });
      console.log(response.data);

      alert("User Created Successfully");
      onSuccess()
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
          <h2 className="text-3xl font-bold text-gray-900">Create Account</h2>
        </div>

        <form onSubmit={handleOnSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Full Name
            </label>
            <input
              type="text"
              required
              className="w-full px-4 py-3 mt-1 border border-gray-300 rounded-xl focus:ring-2 focus:ring-slate-900 focus:border-transparent outline-none transition-all"
              placeholder="John Doe"
              value={credentials.name}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setCredentials({ ...credentials, name: e.target.value })
              }
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email Address
            </label>
            <input
              type="email"
              required
              className="w-full px-4 py-3 mt-1 border border-gray-300 rounded-xl focus:ring-2 focus:ring-slate-900 focus:border-transparent outline-none transition-all"
              placeholder="name@example.com"
              value={credentials.email}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setCredentials({ ...credentials, email: e.target.value })
              }
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              required
              className="w-full px-4 py-3 mt-1 border border-gray-300 rounded-xl focus:ring-2 focus:ring-slate-900 focus:border-transparent outline-none transition-all"
              placeholder="••••••••"
              value={credentials.password}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setCredentials({ ...credentials, password: e.target.value })
              }
            />
          </div>

          <button className="w-full bg-slate-900 text-white py-3 rounded-xl font-semibold hover:bg-slate-800 transition-colors disabled:bg-slate-400">
            SignUp
          </button>
        </form>
      </div>
    </div>
  );
};

export default Signup;

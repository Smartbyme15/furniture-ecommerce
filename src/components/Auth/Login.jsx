import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { loginUser, socialLogin } from "../../firebase/auth";

const Login = ({ switchToSignup }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const userCredential = await loginUser(formData.email, formData.password);
      console.log("Login success:", userCredential.user);
      alert("Login successful!");
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  const handleSocialLogin = async (provider) => {
    try {
      const result = await socialLogin(provider);
      console.log("Social login success:", result.user);
      alert("Social login successful!");
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  return (
    <div className="bg-white p-6 rounded shadow-md">
      <h2 className="text-2xl font-bold mb-4">Login</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full border px-3 py-2 rounded"
          />
        </div>
        <div className="relative">
          <label>Password</label>
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            className="w-full border px-3 py-2 rounded"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-2 top-9"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
        <button type="submit" className="w-full bg-amber-800 text-white py-2 rounded">
          Login
        </button>
      </form>

      <p className="mt-4 text-center">
        Don't have an account?{" "}
        <button onClick={switchToSignup} className="text-amber-700 underline">
          Signup
        </button>
      </p>

      <div className="mt-4 flex gap-2">
        <button onClick={() => handleSocialLogin("google")} className="flex-1 py-2 border rounded">Google</button>
        <button onClick={() => handleSocialLogin("facebook")} className="flex-1 py-2 border rounded">Facebook</button>
        <button onClick={() => handleSocialLogin("apple")} className="flex-1 py-2 border rounded">Apple</button>
      </div>
    </div>
  );
};

export default Login;

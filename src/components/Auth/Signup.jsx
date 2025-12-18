import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { signupUser, socialLogin } from "../../firebase/auth";

const Signup = ({ switchToLogin }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [formData, setFormData] = useState({ firstName:"", lastName:"", email:"", phone:"", password:"", confirmPassword:"" });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    if (!agreed) {
      alert("You must agree to the terms");
      return;
    }
    try {
      const userCredential = await signupUser(formData.email, formData.password);
      console.log("Signup success:", userCredential.user);
      alert("Signup successful!");
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  const handleSocialLogin = async (provider) => {
    try {
      const result = await socialLogin(provider);
      console.log("Social signup success:", result.user);
      alert("Social signup successful!");
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  return (
    <div className="bg-white p-6 rounded shadow-md">
      <h2 className="text-2xl font-bold mb-4">Signup</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-2">
          <input type="text" name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange} required className="border px-3 py-2 rounded"/>
          <input type="text" name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleChange} required className="border px-3 py-2 rounded"/>
        </div>
        <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required className="w-full border px-3 py-2 rounded"/>
        <input type="tel" name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} required className="w-full border px-3 py-2 rounded"/>
        <div className="relative">
          <input type={showPassword ? "text":"password"} name="password" placeholder="Password" value={formData.password} onChange={handleChange} required className="w-full border px-3 py-2 rounded"/>
          <button type="button" onClick={()=>setShowPassword(!showPassword)} className="absolute right-2 top-2">{showPassword ? <EyeOff size={20}/> : <Eye size={20}/>}</button>
        </div>
        <div className="relative">
          <input type={showConfirm ? "text":"password"} name="confirmPassword" placeholder="Confirm Password" value={formData.confirmPassword} onChange={handleChange} required className="w-full border px-3 py-2 rounded"/>
          <button type="button" onClick={()=>setShowConfirm(!showConfirm)} className="absolute right-2 top-2">{showConfirm ? <EyeOff size={20}/> : <Eye size={20}/>}</button>
        </div>
        <label className="flex items-center">
          <input type="checkbox" checked={agreed} onChange={e=>setAgreed(e.target.checked)} className="mr-2"/>
          I agree to Terms & Privacy
        </label>
        <button type="submit" className="w-full bg-amber-800 text-white py-2 rounded">Signup</button>
      </form>

      <p className="mt-4 text-center">
        Already have an account?{" "}
        <button onClick={switchToLogin} className="text-amber-700 underline">Login</button>
      </p>

      <div className="mt-4 flex gap-2">
        <button onClick={() => handleSocialLogin("google")} className="flex-1 py-2 border rounded">Google</button>
        <button onClick={() => handleSocialLogin("facebook")} className="flex-1 py-2 border rounded">Facebook</button>
        <button onClick={() => handleSocialLogin("apple")} className="flex-1 py-2 border rounded">Apple</button>
      </div>
    </div>
  );
};

export default Signup;

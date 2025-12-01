import { useState, useContext } from "react";
import { login } from "../api/auth";
import { AuthContext } from "../context/authContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const { loginUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const submit = async () => {
    try {
      const res = await login(email,password);
      loginUser({ role: res.data.role, name: res.data.name }, res.data.token);
      navigate(res.data.role === "Admin" ? "/admin" : "/faculty");
    } catch(err) { alert("Invalid login"); }
  };

  return (
    <div style={{padding:40}}>
      <h2>Login</h2>
      <input placeholder="email" onChange={e=>setEmail(e.target.value)}/>
      <input placeholder="password" type="password" onChange={e=>setPassword(e.target.value)}/>
      <button onClick={submit}>Login</button>
    </div>
  );
}

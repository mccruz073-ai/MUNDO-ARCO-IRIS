import { useState } from "react";
import { auth } from "./firebase";
import { signInWithEmailAndPassword } from "firebase/auth";

export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  async function logar() {
    await signInWithEmailAndPassword(auth, email, senha);
    window.location.href = "/admin";
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-blue-100">
      <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-md grid gap-3">
        <h1 className="text-3xl font-bold text-purple-700 text-center">Login Admin</h1>
        <input placeholder="E-mail" onChange={e=>setEmail(e.target.value)} className="input"/>
        <input type="password" placeholder="Senha" onChange={e=>setSenha(e.target.value)} className="input"/>
        <button onClick={logar} className="btn-primary">Entrar</button>
      </div>
    </div>
  );
}

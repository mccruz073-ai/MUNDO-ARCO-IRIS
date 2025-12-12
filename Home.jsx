import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-200 via-purple-200 to-blue-200 flex flex-col items-center justify-center p-6">
      <h1 className="text-5xl font-extrabold text-purple-700 mb-6 drop-shadow-xl text-center">
        🌈 Centro Educacional Mundo Arco-Íris
      </h1>
      <Link to="/matricula">
        <button className="bg-purple-600 text-white px-8 py-4 rounded-2xl text-xl shadow-lg">Fazer Matrícula</button>
      </Link>
      <Link to="/admin" className="mt-4">
        <button className="bg-green-600 text-white px-8 py-4 rounded-2xl text-xl shadow-lg">Acessar Painel Admin</button>
      </Link>
    </div>
  );
}

import { useState, useEffect } from "react";
import { db } from "./firebase";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";

export default function Admin() {
  const [matriculas, setMatriculas] = useState([]);

  async function carregar() {
    const snap = await getDocs(collection(db, "matriculas"));
    setMatriculas(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  }

  async function apagar(id) {
    await deleteDoc(doc(db, "matriculas", id));
    carregar();
  }

  useEffect(() => { carregar(); }, []);

  return (
    <div className="min-h-screen p-6 bg-green-100">
      <h1 className="text-4xl font-bold text-green-700 text-center mb-6">Painel Administrativo</h1>
      <div className="grid gap-4 max-w-3xl mx-auto">
        {matriculas.map(m => (
          <div key={m.id} className="bg-white p-4 rounded-xl shadow">
            <p><b>Criança:</b> {m.nome}</p>
            <p><b>Responsável:</b> {m.responsavel}</p>
            <p><b>Telefone:</b> {m.telefone}</p>
            <button onClick={()=>apagar(m.id)} className="bg-red-600 text-white px-4 py-2 rounded-xl mt-3">Excluir</button>
          </div>
        ))}
      </div>
    </div>
  );
}

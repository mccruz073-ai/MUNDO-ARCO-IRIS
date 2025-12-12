import { useState } from "react";
import { db } from "./firebase";
import { collection, addDoc } from "firebase/firestore";
import jsPDF from "jspdf";
import QRCode from "qrcode";

export default function Matricula() {
  const [form, setForm] = useState({ nome:"", nascimento:"", idade:"", infoMedica:"", responsavel:"", telefone:"", endereco:"" });
  const [enviada, setEnviada] = useState(false);
  const [qrcode, setQrcode] = useState(null);

  function handle(e) { setForm({ ...form, [e.target.name]: e.target.value }); }

  async function enviar() {
    await addDoc(collection(db, "matriculas"), form);
    setEnviada(true);
    const url = `https://wa.me/55${form.telefone}?text=Matricula enviada!`;
    const qr = await QRCode.toDataURL(url);
    setQrcode(qr);
  }

  function gerarPDF() {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("MATRÍCULA – MUNDO ARCO-ÍRIS", 10, 20);

    let y = 40;
    Object.entries(form).forEach(([k, v]) => { doc.text(`${k.toUpperCase()}: ${v}`, 10, y); y += 10; });

    if (qrcode) doc.addImage(qrcode, "PNG", 140, 20, 50, 50);
    doc.save("matricula_arco_iris.pdf");
  }

  return (
    <div className="min-h-screen p-6 bg-yellow-100 flex flex-col items-center">
      <h1 className="text-4xl font-bold text-purple-700 mb-6">Formulário de Matrícula</h1>
      {!enviada ? (
        <div className="w-full max-w-xl bg-white p-6 rounded-2xl shadow-xl grid gap-4">
          <input name="nome" placeholder="Nome da criança" onChange={handle} className="input"/>
          <input type="date" name="nascimento" onChange={handle} className="input"/>
          <input name="idade" placeholder="Idade" onChange={handle} className="input"/>
          <textarea name="infoMedica" placeholder="Informações médicas" onChange={handle} className="input"/>
          <input name="responsavel" placeholder="Responsável" onChange={handle} className="input"/>
          <input name="telefone" placeholder="Telefone" onChange={handle} className="input"/>
          <textarea name="endereco" placeholder="Endereço completo" onChange={handle} className="input"/>
          <button onClick={enviar} className="btn-primary">Enviar Matrícula ✨</button>
        </div>
      ) : (
        <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-xl text-center">
          <h2 className="text-2xl font-bold text-green-700 mb-4">Matrícula Enviada! 🎉</h2>
          <img src={qrcode} alt="QR Code" className="mx-auto w-40"/>
          <button className="btn-primary mt-6" onClick={gerarPDF}>Gerar PDF 📄</button>
        </div>
      )}
    </div>
  );
}

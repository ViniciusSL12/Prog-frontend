"use client";

import Image from "next/image";

export default function Profile() {
  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <Image
        src="/me.jpg" // coloque sua foto dentro de /public/me.jpg
        alt="Minha Foto"
        width={150}
        height={150}
        style={{
          borderRadius: "50%",
          boxShadow: "0px 4px 8px rgba(0,0,0,0.2)",
        }}
      />
      <h2 style={{ marginTop: "15px", fontSize: "20px", fontWeight: "bold" }}>
        Vinicius Simas Lima
      </h2>
      <p style={{ marginTop: "10px", maxWidth: "400px", margin: "10px auto", color: "#555" }}>
        Sou estudante de Sistemas para Internet e apaixonado por tecnologia.  
        Tenho experiência com React e gosto de aprender coisas novas todos os dias.
      </p>
    </div>
  );
}

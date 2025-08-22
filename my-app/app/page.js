import Profile from "@/components/Profile";

export default function Home() {
  return (
    <div style={{ textAlign: "center" }}>
      <h1 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "20px" }}>
        Site criado para a disciplina Programação Front-End
      </h1>
      <Profile />
    </div>
  );
}


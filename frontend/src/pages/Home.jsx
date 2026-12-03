import { getUser } from "../api.js";

function Home() {
  const user = getUser();

  return (
    <main className="page">
      <h1 id="project-name">Sakan</h1>
      <p>Find your perfect student accommodation.</p>
      {user && <p>Welcome back, {user.name}!</p>}
    </main>
  );
}

export default Home;

import { useEffect, useState } from "react";
import Login from "./components/login";
import Dashboard from "./components/Dashboar";

function App() {
  const [token, setToken] = useState<string | null>(null);

  // 👇 Al cargar la app, recuperar token
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    if (storedToken) {
      setToken(storedToken);
    }
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Wellness Hub</h1>

      {!token ? (
        <Login onLogin={setToken} />
      ) : (
        <Dashboard token={token} onLogout={() => setToken(null)} />
      )}
    </div>
  );
}

export default App;
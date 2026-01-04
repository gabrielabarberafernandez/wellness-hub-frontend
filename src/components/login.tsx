type Props = {
  onLogin: (token: string) => void;
};

export default function Login({ onLogin }: Props) {
  const handleLogin = async () => {
    const response = await fetch("http://localhost:4000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email: "gabriela@test.com",
        password: "123456"
      })
    });

    const data = await response.json();

    // 👇 Guardar token
    localStorage.setItem("token", data.token);
    onLogin(data.token);
  };

  return (
    <div>
      <h2>Login</h2>
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

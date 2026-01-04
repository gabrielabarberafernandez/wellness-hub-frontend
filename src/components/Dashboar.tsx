import { useEffect, useState } from "react";

type Props = {
  token: string;
  onLogout: () => void;
};

type Mood = {
  _id: string;
  mood: string;
  note?: string;
};

export default function Dashboard({ token, onLogout }: Props) {
  const [moods, setMoods] = useState<Mood[]>([]);
  const [mood, setMood] = useState("happy");
  const [note, setNote] = useState("");

  useEffect(() => {
    fetchMoods();
  }, [token]);

  const fetchMoods = async () => {
    const res = await fetch("http://localhost:4000/api/moods", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    const data = await res.json();
    setMoods(data);
  };

  const handleCreateMood = async () => {
    if (!mood) return;

    await fetch("http://localhost:4000/api/moods", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ mood, note })
    });

    setNote("");
    fetchMoods();
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    onLogout();
  };

  return (
    <div>
      <button onClick={handleLogout}>Logout</button>

      <h2>Create mood</h2>

      <select value={mood} onChange={e => setMood(e.target.value)}>
        <option value="happy">😊 Happy</option>
        <option value="neutral">😐 Neutral</option>
        <option value="sad">😢 Sad</option>
      </select>

      <br />

      <textarea
        placeholder="Write a note..."
        value={note}
        onChange={e => setNote(e.target.value)}
      />

      <br />

      <button onClick={handleCreateMood}>Save mood</button>

      <h2>My moods</h2>
      <ul>
        {moods.map(m => (
          <li key={m._id}>
            <strong>{m.mood}</strong> – {m.note}
          </li>
        ))}
      </ul>
    </div>
  );
}
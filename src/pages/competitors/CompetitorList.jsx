import { useEffect, useState } from "react";
import {
  getCompetitors,
  createCompetitor,
  deleteCompetitor,
} from "../../services/competitor.service";

export default function Competitors() {
  const [competitors, setCompetitors] = useState([]);
  const [name, setName] = useState("");

  const loadCompetitors = async () => {
    const res = await getCompetitors();
    setCompetitors(res.data);
  };

  useEffect(() => {
    loadCompetitors();
  }, []);

  const handleAdd = async () => {
    if (!name) return;
    await createCompetitor({ name });
    setName("");
    loadCompetitors();
  };

  const handleDelete = async (id) => {
    await deleteCompetitor(id);
    loadCompetitors();
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Competitors</h1>

      <div className="flex gap-2 mb-6">
        <input
          className="border p-2 rounded w-64"
          placeholder="Competitor name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button
          onClick={handleAdd}
          className="bg-black text-white px-4 rounded"
        >
          Add
        </button>
      </div>

      <ul className="space-y-3">
        {competitors.map((c) => (
          <li
            key={c._id}
            className="border p-3 flex justify-between rounded"
          >
            <span>{c.name}</span>
            <button
              onClick={() => handleDelete(c._id)}
              className="text-red-500"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

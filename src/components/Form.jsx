import { useState } from "react";
export default function Form({ onCancel, onAdd }) {
  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [date, setDate] = useState("");
  const [textarea, setTextarea] = useState("");

  

  const handeSubmit = () => {
    if (!name || !country || !date || !textarea)
      alert("Iltimos maydonni tuldiring ");

    const newDestination = {
      name,
      country,
      date,
      textarea,
    };
    
    onAdd(newDestination);
    onCancel()

     setName(""),
     setCountry(""),
     setDate(""),
     setTextarea("")

  };

  

  return (
    <div>
      <input
        type="text"
        className="input"
        placeholder="Destination name"
        onChange={(e) => setName(e.target.value) }
      />
      <input
        type="text"
        className="input"
        placeholder="Country"
        onChange={(e) => setCountry(e.target.value)}
      />
      <input
        type="date"
        className="input"
        onChange={(e) => setDate(e.target.value)}
      />
      <textarea
        className="input textarea"
        placeholder="Description (optimal)"
        onChange={(e) => setTextarea(e.target.value)}
      />
      <div className="btn-group">
        <button className="btn btn-gray" onClick={onCancel}>
          Cancel{" "}
        </button>
        <button className="btn " onClick={handeSubmit}>
          Add destination{" "}
        </button>
      </div>
    </div>
  );
}

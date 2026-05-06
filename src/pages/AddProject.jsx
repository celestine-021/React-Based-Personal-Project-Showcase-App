import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddProject() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: ""
  });

  function handleSubmit(e) {
    e.preventDefault();

    fetch("http://localhost:3001/projects", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(form)
    }).then(() => {
      navigate("/projects");
    });
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Project</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Title"
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
        />

        <input
          placeholder="Description"
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />

        <button type="submit">Add</button>
      </form>
    </div>
  );
}

export default AddProject;
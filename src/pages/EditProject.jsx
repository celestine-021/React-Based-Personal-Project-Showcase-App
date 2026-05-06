import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function EditProject() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: ""
  });

  useEffect(() => {
    fetch(`http://localhost:3001/projects/${id}`)
      .then(res => res.json())
      .then(data => setForm(data));
  }, [id]);

  function handleUpdate(e) {
    e.preventDefault();

    fetch(`http://localhost:3001/projects/${id}`, {
      method: "PATCH",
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
      <h2>Edit Project</h2>

      <form onSubmit={handleUpdate}>
        <input
          value={form.title}
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
        />

        <input
          value={form.description}
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />

        <button type="submit">Update</button>
      </form>
    </div>
  );
}

export default EditProject;
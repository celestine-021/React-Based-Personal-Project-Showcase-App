import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  function fetchProjects() {
    fetch("http://localhost:3001/projects")
      .then(res => res.json())
      .then(data => setProjects(data));
  }

  useEffect(() => {
    fetchProjects();
  }, []);

  function handleDelete(id) {
    fetch(`http://localhost:3001/projects/${id}`, {
      method: "DELETE"
    }).then(() => fetchProjects());
  }

  const filtered = projects.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>Projects</h2>

      <input
        placeholder="Search project..."
        onChange={(e) => setSearch(e.target.value)}
      />

      {filtered.map(project => (
        <div key={project.id} style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
          <h3>{project.title}</h3>
          <p>{project.description}</p>

          <button onClick={() => navigate(`/edit/${project.id}`)}>
            Update
          </button>

          <button onClick={() => handleDelete(project.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Projects;
import { useState, useEffect } from "react";

function useProjects() {
  const [projects, setProjects] = useState([]);

  const fetchProjects = () => {
    fetch("http://localhost:3001/projects")
      .then(res => res.json())
      .then(data => setProjects(data));
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // CREATE
  const addProject = (project) => {
    return fetch("http://localhost:3001/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(project)
    }).then(() => fetchProjects());
  };

  // DELETE
  const deleteProject = (id) => {
    return fetch(`http://localhost:3001/projects/${id}`, {
      method: "DELETE"
    }).then(() => fetchProjects());
  };

  // UPDATE
  const updateProject = (id, data) => {
    return fetch(`http://localhost:3001/projects/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    }).then(() => fetchProjects());
  };

  return {
    projects,
    addProject,
    deleteProject,
    updateProject
  };
}

export default useProjects;
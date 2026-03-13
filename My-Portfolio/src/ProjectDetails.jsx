import { useParams } from "react-router-dom";
import { Github } from "lucide-react";
import projects from "./ProjectData.js";

export default function ProjectDetails() {
  const { id } = useParams();

  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-2xl font-bold text-red-500">Project not found!</h1>
        <p>The project with ID "{id}" does not exist.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <div className="flex items-center justify-between gap-4 mb-4">
        <h1 className="text-4xl font-bold">{project.title}</h1>

        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-700"
          >
            <Github size={18} />
            GitHub
          </a>
        )}
      </div>

      <p className="text-lg mb-6">{project.description}</p>

      {project.demo && (
        <div className="mb-6">
          <h3 className="text-2xl font-semibold mb-2">Demo</h3>
          <video width="100%" height="auto" controls>
            <source src={project.demo} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      )}

      <h3 className="text-2xl font-semibold mb-2">Tech Stack</h3>
      <ul className="list-disc list-inside mb-6">
        {project.tech && project.tech.length > 0 ? (
          project.tech.map((tech) => <li key={tech}>{tech}</li>)
        ) : (
          <li>No tech stack listed.</li>
        )}
      </ul>

      <h3 className="text-2xl font-semibold mb-2">Features</h3>
      <ul className="list-disc list-inside mb-6">
        {project.features && project.features.length > 0 ? (
          project.features.map((f) => <li key={f}>{f}</li>)
        ) : (
          <li>No features listed.</li>
        )}
      </ul>
    </div>
  );
}

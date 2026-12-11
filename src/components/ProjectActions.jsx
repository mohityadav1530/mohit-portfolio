export default function ProjectActions({ project }) {
  return (
    <div className="proj-actions">
      <a className="btn btn--solid btn--sm" href={project.url} target="_blank" rel="noopener noreferrer">
        Live Demo<span className="sr-only"> of {project.name} (opens in a new tab)</span>
      </a>
      <a className="textlink" href={project.url} target="_blank" rel="noopener noreferrer">
        View Project<span className="sr-only">: {project.name} (opens in a new tab)</span>
      </a>
    </div>
  );
}

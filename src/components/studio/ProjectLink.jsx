import { Link } from 'react-router-dom';

// Links to a project: in-site pages go through the router, external sites
// (project.external) open in a new tab.
export default function ProjectLink({ project, children, ...props }) {
  if (project.external) {
    return (
      <a href={project.href} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
      </a>
    );
  }
  return (
    <Link to={project.href} {...props}>
      {children}
    </Link>
  );
}

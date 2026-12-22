import type { Project } from "@/data/portfolio";
import { ExternalIcon, GitHubIcon } from "./Icons";

export default function ProjectLinks({ project, compact = false }: { project: Project; compact?: boolean }) {
  const { github, links = [], live, title } = project;
  return (
    <div className={compact ? "project-links compact" : "project-links"}>
      {github && (
        <a href={github} target="_blank" rel="noopener noreferrer" aria-label={`${title} source code on GitHub`}>
          <GitHubIcon size={18} />
          {!compact && <span>Code</span>}
        </a>
      )}
      {links.map((l) => (
        <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" aria-label={`${title}: ${l.label}`}>
          <ExternalIcon size={18} />
          {!compact && <span>{l.label}</span>}
        </a>
      ))}
      {live && (
        <a href={live} target="_blank" rel="noopener noreferrer" aria-label={`${title} live site`}>
          <ExternalIcon size={18} />
          {!compact && <span>Live</span>}
        </a>
      )}
    </div>
  );
}

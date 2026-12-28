import "./WorkCardStyle.css";
import React from "react";

const WorkCard = ({ title, category, stack, summary, highlights = [], source }) => {
  const isProjectRepository = source && source !== "https://github.com/swapniltake1";

  return (
    <article className="project-card">
      <div className="project-meta">
        <span>{category}</span>
        <span>{stack}</span>
      </div>
      <h3 className="project-title">{title}</h3>
      <p className="project-summary">{summary}</p>
      {highlights.length > 0 && (
        <ul className="project-highlights">
          {highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
        </ul>
      )}
      {source && (
        <div className="pro-btn">
          <a
            href={source}
            className="btn btn-light"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${isProjectRepository ? "View source code for" : "Browse GitHub profile for"} ${title}`}
          >
            {isProjectRepository ? "View Source Code" : "Explore GitHub"} <span aria-hidden="true">↗</span>
          </a>
        </div>
      )}
    </article>
  );
};

export default WorkCard;

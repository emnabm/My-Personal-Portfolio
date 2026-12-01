import React, { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import ProjectDetailModal from "./ProjectDetailModal";
import projectsData from "./projectsData";

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <Container fluid className="project-section" id="projects">
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Academic projects and internship work.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          {projectsData.map((project) => (
            <Col md={4} className="project-card" key={project.id}>
              <ProjectCard
                imgPath={project.imgPath}
                isBlog={project.isBlog}
                title={project.title}
                description={project.description}
                ghLink={project.ghLink}
                demoLink={project.demoLink}
                tags={project.tags}
                onViewDetails={
                  project.details ? () => setSelectedProject(project) : undefined
                }
              />
            </Col>
          ))}
        </Row>
      </Container>

      <ProjectDetailModal
        project={selectedProject}
        onHide={() => setSelectedProject(null)}
      />
    </Container>
  );
}

export default Projects;

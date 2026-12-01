import React from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { CgWebsite } from "react-icons/cg";
import { BsGithub, BsInfoCircle } from "react-icons/bs";

function ProjectCards(props) {
  return (
    <Card className="project-card-view">
      <Card.Img variant="top" src={props.imgPath} alt={props.title || "card-img"} />
      <Card.Body className="d-flex flex-column">
        <Card.Title>{props.title}</Card.Title>
        <Card.Text style={{ textAlign: "justify" }}>
          {props.description}
        </Card.Text>

        {props.tags && props.tags.length > 0 && (
          <div className="project-card-tags">
            {props.tags.slice(0, 5).map((tag, idx) => (
              <span key={idx} className="project-card-tag">
                {tag}
              </span>
            ))}
            {props.tags.length > 5 && (
              <span className="project-card-tag project-card-tag-more">
                +{props.tags.length - 5}
              </span>
            )}
          </div>
        )}

        <div className="mt-auto pt-2 project-card-actions">
          <Button variant="primary" href={props.ghLink} target="_blank" rel="noreferrer">
            <BsGithub /> &nbsp;
            {props.isBlog ? "Blog" : "GitHub"}
          </Button>

          {/* If the component contains Demo link and if it's not a Blog then, it will render the below component  */}
          {!props.isBlog && props.demoLink && (
            <Button
              variant="primary"
              href={props.demoLink}
              target="_blank"
              rel="noreferrer"
            >
              <CgWebsite /> &nbsp;
              {"Demo"}
            </Button>
          )}

          {props.onViewDetails && (
            <Button
              variant="primary"
              onClick={props.onViewDetails}
              className="project-details-btn"
            >
              <BsInfoCircle /> &nbsp;
              {"Details"}
            </Button>
          )}
        </div>
      </Card.Body>
    </Card>
  );
}
export default ProjectCards;

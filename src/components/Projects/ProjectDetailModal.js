import React, { useState, useEffect } from "react";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import { BsGithub } from "react-icons/bs";
import { CgWebsite } from "react-icons/cg";
import { AiOutlineClose } from "react-icons/ai";

function GalleryImage({ item }) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [item.src]);

  return (
    <div className="project-gallery-item">
      <div className="project-gallery-frame">
        {!imgFailed ? (
          <img
            src={item.src}
            alt={item.label}
            className="project-gallery-img"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className="project-gallery-placeholder">
            <span className="project-gallery-placeholder-title">{item.label}</span>
            <code className="project-gallery-placeholder-path">
              TODO: Add {item.todoFile}
            </code>
          </div>
        )}
      </div>
      <div className="project-gallery-caption">{item.label}</div>
    </div>
  );
}

function ProjectDetailModal({ project, onHide }) {
  if (!project || !project.details) return null;

  const { details } = project;

  return (
    <Modal
      show={Boolean(project)}
      onHide={onHide}
      size="lg"
      centered
      dialogClassName="project-detail-modal"
      contentClassName="project-detail-modal-content"
    >
      <Modal.Header className="project-detail-modal-header">
        <div>
          {details.context && (
            <p className="project-detail-context">{details.context}</p>
          )}
          <Modal.Title className="project-detail-title">
            {project.title}
          </Modal.Title>
        </div>
        <button
          type="button"
          className="project-detail-close-btn"
          onClick={onHide}
          aria-label="Close"
        >
          <AiOutlineClose />
        </button>
      </Modal.Header>

      <Modal.Body className="project-detail-modal-body">
        <div className="project-detail-overview">
          <div className="project-detail-info-row">
            <strong>Objective:</strong> {details.objective}
          </div>
          <div className="project-detail-info-row">
            <strong>Dataset:</strong> {details.dataset}
          </div>
          {details.demoDescription && (
            <div className="project-detail-info-row">
              <strong>Demo Interface:</strong> {details.demoDescription}
            </div>
          )}
        </div>

        {details.keyResult && (
          <div className="project-detail-highlight">
            <span className="project-detail-highlight-label">Key Finding</span>
            <p className="mb-0">{details.keyResult}</p>
          </div>
        )}

        {details.steps && details.steps.length > 0 && (
          <div className="project-detail-block">
            <h5 className="project-detail-section-title">Project Pipeline</h5>
            <div className="project-steps-list">
              {details.steps.map((step, index) => (
                <div key={index} className="project-step-item">
                  <span className="project-step-number">{index + 1}</span>
                  <div>
                    <div className="project-step-title">{step.title}</div>
                    <div className="project-step-text">{step.text}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {details.comparison && details.comparison.length > 0 && (
          <div className="project-detail-block">
            <h5 className="project-detail-section-title">
              Model Comparison: Baseline vs. Improved
            </h5>
            <div className="table-responsive">
              <table className="project-comparison-table">
                <thead>
                  <tr>
                    <th>Criterion</th>
                    <th>Baseline (U-Net from scratch)</th>
                    <th>Improved (U-Net + ResNet34)</th>
                  </tr>
                </thead>
                <tbody>
                  {details.comparison.map((row, idx) => (
                    <tr
                      key={idx}
                      className={row.highlight ? "comparison-row-highlight" : ""}
                    >
                      <td className="comparison-metric-cell">{row.metric}</td>
                      <td>{row.baseline}</td>
                      <td className="comparison-improved-cell">{row.improved}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {details.gallery && details.gallery.length > 0 && (
          <div className="project-detail-block">
            <h5 className="project-detail-section-title">
              Architecture, Results &amp; Interface
            </h5>
            <div className="project-gallery-grid">
              {details.gallery.map((item, idx) => (
                <GalleryImage key={idx} item={item} />
              ))}
            </div>
          </div>
        )}

        {project.tags && project.tags.length > 0 && (
          <div className="project-detail-block">
            <h5 className="project-detail-section-title">Technologies</h5>
            <div className="project-modal-tags">
              {project.tags.map((tag, idx) => (
                <span key={idx} className="project-modal-tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </Modal.Body>

      <Modal.Footer className="project-detail-modal-footer">
        <Button
          variant="primary"
          href={project.ghLink}
          target="_blank"
          rel="noreferrer"
        >
          <BsGithub /> &nbsp;GitHub
        </Button>
        {!project.isBlog && project.demoLink && (
          <Button
            variant="primary"
            href={project.demoLink}
            target="_blank"
            rel="noreferrer"
          >
            <CgWebsite /> &nbsp;Demo
          </Button>
        )}
        <Button
          variant="outline-light"
          onClick={onHide}
          className="project-detail-close-footer"
        >
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default ProjectDetailModal;

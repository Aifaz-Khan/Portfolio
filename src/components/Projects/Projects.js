import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import project1 from "../../Assets/Projects/project1.png";
import project2 from "../../Assets/Projects/project2.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={project1}
              isBlog={false}
              title="Career Pilot"
              description="An AI-powered career counseling platform that helps students and professionals discover their ideal career paths through aptitude testing and personalized guidance."
              ghLink="https://github.com/Aifaz-Khan/CareerPilot"
              demoLink="https://careerpilot-sage.vercel.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={project2}
              isBlog={false}
              title="Mini Mart"
              description="A comprehensive e-commerce solution for small businesses, featuring product management, a shopping cart, and seamless checkout processes."
              ghLink="https://github.com/Aifaz-Khan/College-Hackathon-Project"
              demoLink="https://bootcampproject-amber.vercel.app/"
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;

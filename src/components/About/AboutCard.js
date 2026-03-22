import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi Everyone, I am <span className="purple">Aifaz Khan </span>
            from <span className="purple"> Mumbai, India.</span>
            <br />
            I am currently Pursuing MCA from Mumbai Education Trust,Mumbai<br />
            I have completed My BSCIT from Bvsc College,Mumbai
            <br />
            <br />
            Apart from coding, some other activities that I love to do!
          </p>
          <ul>
            <li className="about-activity">
              <ImPointRight /> Playing Games and Sports
            </li>
            <li className="about-activity">
              <ImPointRight /> Watching Movies and Web Series
            </li>
            <li className="about-activity">
              <ImPointRight /> Travelling
            </li>
          </ul>

          <p style={{ color: "rgb(168, 255, 176)" }}>
            "In the race of progress, only the strongest rises,
            The one who carved his own path and walked beyond the crowd.
            "{" "}
          </p>
          <footer className="blockquote-footer">Aifaz</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;

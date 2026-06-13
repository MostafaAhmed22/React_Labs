import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import MyButton from "./MyButton";
class AboutMeComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      buttonText: "Download Resume",
    };
  }
  render() {
    return (
      <section style={{ padding: "80px 0", backgroundColor: "#fff" }}>
        <Container>
          <Row>
            <Col md={4}>
              <h2 style={{ fontSize: "3.5rem" }}>About me</h2>
            </Col>
            <Col md={8}>
              <p className="mb-4" style={{ lineHeight: "1.8", color: "#555" }}>
                Lorem ipsum dolor sit amet, consetetur sadipscing elitr... Lorem
                ipsum dolor sit amet, consetetur sadipscing elitr... Lorem ipsum
                dolor sit amet, consetetur sadipscing elitr... Lorem ipsum dolor
                sit amet, consetetur sadipscing elitr... Lorem ipsum dolor sit
                amet, consetetur sadipscing elitr... Lorem ipsum dolor sit amet,
                consetetur sadipscing elitr... Lorem ipsum dolor sit amet,
                consetetur sadipscing elitr...
              </p>

              <MyButton
                variant="outline-dark"
                buttonName={this.state.buttonText}
              />
            </Col>
          </Row>
        </Container>
      </section>
    );
  }
}

export default AboutMeComponent;

import React from "react";
// import { Container, Button } from "react-bootstrap";
import MyButton from "../Component/MyButton";

class HeroComponent extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      name: "Mohameed Abu Trika",
      title: "Football Player",
      buttonText: "CONTACT ME",
      imageUrl:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-BXff9LWIHJKyLoDTlfHsrGtQwVaUjwMBu-yU_mesyA&s=10",
    };
  }

  render() {
    // 2. Define your inline style object
    const heroStyle = {
      // Use template literals to inject the imported image variable
      background: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.5)), url(${this.state.imageUrl}) no-repeat center center`,
      backgroundSize: "cover",
      height: "100vh",
      width: "100%",
    };

    const contentStyle = {
      paddingLeft: "10%",
    };

    return (
      <div style={heroStyle} className="d-flex align-items-center">
        <div className="container">
          <div style={contentStyle} className="text-start text-white">
            <h1 className="display-3 fw-semibold mb-3">{this.state.name}</h1>
            <p className="fs-3 fw-light mb-5">{this.state.title}</p>
            <MyButton
              variant="outline-light"
              buttonName={this.state.buttonText}
            />
          </div>
        </div>
      </div>
    );
  }
}

export default HeroComponent;

import React from "react";

class TitleComponent extends React.Component {
  render() {
    return (
       <h2 className={`text-shadow-custom ${this.props.color}`} style={{ fontSize: "3.5rem" }}>
                {this.props.title}
              </h2>
    );
  }
}

export default TitleComponent;

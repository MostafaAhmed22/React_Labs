import React from "react";

class SkillBarComponent extends React.Component {
  

  render() {
    const { name, width } = this.props;

    return (
      <div className="mb-4">
        <div className="d-flex justify-content-between mb-1">
          <span className="fw-bold text-white">{name}</span>
        </div>
        <div
          className="progress rounded-0"
          style={{ height: "30px", backgroundColor: "#e9ecef" }}
        >
          <div
            className="progress-bar"
            style={{
              width: width,
              backgroundColor: "#c0c0c0",
            }}
            role="progressbar"
            aria-valuenow={parseInt(width)}
            aria-valuemin="0"
            aria-valuemax="100"
          ></div>
        </div>
      </div>
    );
  }
}

export default SkillBarComponent;

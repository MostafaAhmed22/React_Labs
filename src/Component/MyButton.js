

import React from "react";

class MyButton extends React.Component {
  constructor(props) {   
    super(props);
    // Props are automatically initialized via super(props)
  }

  static defaultProps = {
    variant: "outline-light",
    buttonName: "Click Me"
  };

  render() {
    // Destructuring props for cleaner, more readable code
    const { variant, buttonName } = this.props;

    return (
      <button
        className={`btn btn-${variant} px-4 py-2 rounded-0 text-uppercase fw-medium`}
        style={{ letterSpacing: "2px" }} 
      >
        {buttonName}
      </button>
    );
  }
}

export default MyButton;
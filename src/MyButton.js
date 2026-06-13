
import React from "react";
import { Button } from "react-bootstrap";
class MyButton extends React.Component {
    constructor(props) {   
        super(props);
       // add title as props to use this component on another place with different title
    }
  render() {
    return (
       <Button
              variant={this.props.variant}
              className="px-4 py-2 rounded-0 text-uppercase fw-medium"
              style={{ letterSpacing: "2px" }} 
            >
              {this.props.buttonName}
            </Button>
    );
  }
}

export default MyButton;
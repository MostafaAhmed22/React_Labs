import React from "react";
import MyButton from "../Component/MyButton";
import TitleComponent from "../Component/TitleComponent";

class AboutMeComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      buttonText: "Download Resume",
    };
  }

  render() {
    return (
      <section className="py-5 bg-white text-dark">
        <div className="container">
          <div className="row align-items-start">
            <div className="col-12 col-md-4 mb-4 mb-md-0">
              <TitleComponent title="About me" color="text-dark" />
            </div>

            <div className="col-12 col-md-8">
              <p
                className="mb-4 text-justify"
                style={{ lineHeight: "1.8", color: "#555" }}
              >
                Lorem ipsum dolor sit amet, consetetur sadipscing elitr... Lorem
                ipsum dolor sit amet, consetetur sadipscing elitr... Lorem ipsum
                dolor sit amet, consetetur sadipscing elitr... Lorem ipsum dolor
                sit amet, consetetur sadipscing elitr... Lorem ipsum dolor sit
                amet, consetetur sadipscing elitr... Lorem ipsum dolor sit amet,
                consetetur sadipscing elitr... Lorem ipsum dolor sit amet,
                consetetur sadipscing elitr...
              </p>

              <MyButton variant="dark" buttonName={this.state.buttonText} />
            </div>
          </div>
        </div>
      </section>
    );
  }
}

export default AboutMeComponent;

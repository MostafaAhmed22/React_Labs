import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLinkedin,
  faFacebook,
  faTwitter,
} from "@fortawesome/free-brands-svg-icons";
import MyButton from "./MyButton"; // Reusing your existing component

class FooterComponent extends React.Component {
  render() {
    return (
      <footer className="py-5 bg-dark text-white">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-12 col-md-4 mb-4 mb-md-0">
              <h5 className="mb-3">GET IN TOUCH</h5>
              <p className="mb-1"> trika@gmail.com</p>
              <p className="mb-0"> 01118181648</p>
            </div>

            <div className="col-12 col-md-4 text-center mb-4 mb-md-0">
              <MyButton variant="outline-light" buttonName="CONTACT ME" />
            </div>

            <div className="col-12 col-md-4 text-md-end">
              <div className="mb-2">
                <a href="#" className="text-white mx-2">
                  <FontAwesomeIcon icon={faLinkedin} size="lg" />
                </a>
                <a href="#" className="text-white mx-2">
                  <FontAwesomeIcon icon={faFacebook} size="lg" />
                </a>
                <a href="#" className="text-white mx-2">
                  <FontAwesomeIcon icon={faTwitter} size="lg" />
                </a>
              </div>
              <p className="text-secondary small mb-0">Copyright © 2019 KR</p>
            </div>
          </div>
        </div>
      </footer>
    );
  }
}

export default FooterComponent;

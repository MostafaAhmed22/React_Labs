import React from "react";
import SkillBarComponent from "./SkillBarComponent";
import TitleComponent from "../Component/TitleComponent";

class SkillsComponent extends React.Component {
  render() {
    const skills = [
      { name: "HTML", width: "90%" },
      { name: "CSS", width: "90%" },
      { name: "JavaScript", width: "85%" },
      { name: "React", width: "85%" },
      { name: "Photoshop", width: "95%" },
    ];

    return (
      <section className="py-5 bg-dark text-white">
        <div className="container">
          <div className="text-center mb-5">
            <TitleComponent title="My Skills" color="text-light" />
            <p className="px-md-5 text-light mt-5">
              Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam
              nonumy eirmod... Lorem ipsum dolor sit amet, consetetur sadipscing
              elitr, sed diam nonumy eirmod... Lorem ipsum dolor sit amet,
              consetetur sadipscing elitr, sed diam nonumy eirmod... Lorem ipsum
              dolor sit amet, consetetur sadipscing elitr, sed diam nonumy
              eirmod... Lorem ipsum dolor sit amet, consetetur sadipscing elitr,
              sed diam nonumy eirmod... Lorem ipsum dolor sit amet, consetetur
              sadipscing elitr, sed diam nonumy eirmod...
            </p>
          </div>

          <div className="row mt-5">
            <div className="col-12 col-md-4">
              <h5 className="mb-4 pb-2 border-bottom border-secondary d-inline-block">
                MY FOCUS
              </h5>
              <ul className="list-unstyled">
                <li className="mb-3">UI/UX Design</li>
                <li className="mb-3">Responsive Design</li>
                <li className="mb-3">Web Design</li>
                <li>Mobile App Design</li>
              </ul>
            </div>

            <div className="col-12 col-md-8">
              {skills.map((skill, index) => (
                <SkillBarComponent
                  key={index}
                  name={skill.name}
                  width={skill.width}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }
}

export default SkillsComponent;

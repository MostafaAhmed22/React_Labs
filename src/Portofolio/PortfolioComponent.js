import React from "react";
import CardItemComponnet from "../Component/CardItemComponnet";
import TitleComponent from "../Component/TitleComponent";
import HeroComponent from "./HeroComponent";
import AboutMeComponent from "../AboutMe/AboutMeComponent";
import SkillsComponent from "./SkillsComponent";
import FooterComponent from "../Component/FooterComponent";

class PortfolioComponent extends React.Component {
  render() {
    const items = [
      "Web Design",
      "Mobile Design",
      "Logo Design",
      "Web Application Development",
      "Mobile Application Development",
      "PWA Development",
    ];

    return (
      <>
        <HeroComponent />
        <AboutMeComponent />
        <SkillsComponent />

        <section className="py-5 bg-white">
          <div className="container">
            <TitleComponent title="Portfolio" color="text-dark" />

            <div className="row mt-5">
              {items.map((item, i) => (
                <CardItemComponnet key={i} title={item} index={i} />
              ))}
            </div>
          </div>
        </section>
        <FooterComponent />
      </>
    );
  }
}

export default PortfolioComponent;

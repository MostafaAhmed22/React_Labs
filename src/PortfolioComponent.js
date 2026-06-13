import React from "react";
import CardItemComponnet from "./CardItemComponnet";
import TitleComponent from "./TitleComponent";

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
    );
  }
}

export default PortfolioComponent;

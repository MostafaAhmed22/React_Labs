import React from "react";

class CardItemComponent extends React.Component {
  render() {
    const { title, index } = this.props;

    const isDark = index % 2 === 0;
    const cardClass = isDark ? "bg-secondary text-white" : "bg-dark text-white";

    return (
      <div className="col-12 col-md-6 col-lg-4 mb-4">
        <div
          className={`p-5 d-flex flex-column align-items-center justify-content-center shadow ${cardClass}`}
          style={{ minHeight: "200px" }}
        >
          <h4 className="text-uppercase text-center mb-3">{title}</h4>
          <div
            style={{ width: "40px", height: "2px", backgroundColor: "#fff" }}
          ></div>
        </div>
      </div>
    );
  }
}

export default CardItemComponent;

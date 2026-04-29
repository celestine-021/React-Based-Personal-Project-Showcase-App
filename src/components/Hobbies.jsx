import React, { Component } from "react";

class Hobbies extends Component {
  constructor() {
    super();

    this.state = {
      hobbies: [
        "Reading",
        "Coding",
        "Traveling",
        "Music",
        "Gaming",
        "Cooking",
        "Photography",
        "Dancing",
        "Writing",
        "Gardening"
      ]
    };
  }

  render() {
    return (
      <section className="hobbies-section">
        <div className="hobbies-heading">
          <h2>My Hobbies</h2>
        </div>
        <ul className="hobbies-list">
          {this.state.hobbies.map((hobby, index) => {
            const isLastFour = index >= this.state.hobbies.length - 4;

            return (
              <li
                key={index}
                className={isLastFour ? 'hobby-item hobby-item--highlight' : 'hobby-item'}
              >
                {hobby}
              </li>
            );
          })}
        </ul>
      </section>
    );
  }
}

export default Hobbies;
import React from "react";
import "./FeatureList.css";

const features = [
  {
    icon: "https://cdn.jsdelivr.net/gh/hfg-gmuend/openmoji@latest/color/svg/1F4B3.svg",
    title: "Improved collection performance",
  },
  {
    icon: "https://cdn.jsdelivr.net/gh/hfg-gmuend/openmoji@latest/color/svg/1F45B.svg",
    title: "Convenient, local payment options",
  },
  {
    icon: "https://cdn.jsdelivr.net/gh/hfg-gmuend/openmoji@latest/color/svg/1F4B5.svg",
    title: "The best price guarantee",
  },
];

export default function FeatureList() {
  return (
    <div className="features-list">
      {features.map((feature, index) => (
        <div key={index} className="feature-card">
          <div className="feature-icon-wrapper">
            <img
              src={feature.icon}
              alt={feature.title}
              className="feature-icon"
            />
          </div>
          <p className="feature-title">{feature.title}</p>
        </div>
      ))}
    </div>
  );
}

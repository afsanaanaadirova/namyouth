import React, { useState } from "react";
import ReactDOM from "react-dom";
import { Tooltip as ReactTooltip } from "react-tooltip";

import "./styles.css";

import MapChart from "./MapChart";

export default function App() {
  const [content, setContent] = useState("");

  return (
    <div>
      <MapChart setTooltipContent={setContent} />
      {console.log(content)}
      <ReactTooltip>{content}</ReactTooltip>
    </div>
  );
}



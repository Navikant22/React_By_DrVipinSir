import React from "react";
import DisplayInfo from "./components/DisplayInfo";

const App = () => {
  let name = "Dr.Vipin Chaudhary";
  const playlist1 = [
    { id: 1, info: "Java tutorials" },
    { id: 2, info: "Kotlin tutorials" },
    { id: 3, info: "Ruby tutorials" },
    { id: 4, info: "Flutter tutorials" },
    { id: 5, info: "Js tutorials" },
  ];
  const playlist = [
    "Java tutorials",
    "Kotlin tutorials",
    "Ruby tutorials",
    "Flutter tutorials",
    "Js tutorials",
  ];

  return (
    <div>
      <h1>React 19 App</h1>

      <DisplayInfo name={name} playlist={playlist} playlist1={playlist1} />
    </div>
  );
};

export default AppProps;

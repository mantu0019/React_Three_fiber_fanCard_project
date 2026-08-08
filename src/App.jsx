import { Canvas } from "@react-three/fiber";
import React from "react";
import Experience from "./components/Experience";

const App = () => {
  return (
    <div className=" w-full h-screen bg-black">
      <Canvas color="red">
        <Experience />
      </Canvas>
    </div>
  );
};

export default App;

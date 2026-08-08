import { useControls } from "leva";
import { imagesLinks } from "../data/cardImages";
import React, { useMemo, useRef } from "react";
import ImagesPlane from "./ImagesPlane";
import { useFrame } from "@react-three/fiber";

const FanGroup = () => {
  const {
    numPlanes,
    spreadAngles,
    planeHeight,
    planeWidth,
    positionY,
    positionX,
    rotationOfSpeed,
    backgroundColor
  } = useControls("Book Fan Controls", {
    numPlanes: {
      value: 6,
      min: 2,
      max: 30,
      step: 0.2,
      label: "No. of Planes ",
    },
    spreadAngles: {
      value: 360,
      min: 20,
      max: 360,
      step: 1,
      label: "spread Angles",
    },
    planeWidth: {
      value: 2.5,
      min: 0.4,
      max: 6,
      step: 0.1,
      label: "Plane Width",
    },
    planeHeight: {
      value: 2.5,
      min: 0.4,
      max: 8,
      step: 0.1,
      label: "Plane Height",
    },
    positionY: {
      value: -1.5,
      min: -6,
      max: 6,
      step: 0.1,
      label: "Y-position",
    },
    positionX: {
      value: -1.5,
      min: -6,
      max: 6,
      step: 0.1,
      label: "X-position",
    },
    rotationOfSpeed: {
      value: 0.2,
      min: 0.01,
      max: 6,
      step: 0.01,
      label: "Rotation of Speed",
    },
    backgroundColor: {
      value: "#000000",
      label: "Background",
    },
  });

  const planes = useMemo(() => {
    const count = numPlanes;
    const totalArcRad = (spreadAngles * Math.PI) / 180;
    const step = totalArcRad / (count - 1);
    const startingAngles = -totalArcRad / 2;

    return Array.from({ length: count }, (_, i) => {
      const angle = startingAngles + i * step;
      return {
        key: i,
        url: imagesLinks[i % imagesLinks.length],
        position: [0, 0, 0],
        rotation: [0, angle, 0],
      };
    });
  }, [numPlanes, spreadAngles]);

  const groupRef = useRef(null);

  useFrame((state, delta) => {
    groupRef.current.rotation.y += rotationOfSpeed * delta;
  });

  return (
    <>
    <color attach={"background"} args={[backgroundColor]}/>
      <group ref={groupRef} position={[positionX, positionY, 0]}>
        {planes.map((plane) => (
          <ImagesPlane
            key={plane.key}
            url={plane.url}
            position={plane.position}
            rotation={plane.rotation}
            planeWidth={planeWidth}
            planeHeight={planeHeight}
          />
        ))}
      </group>
    </>
  );
};

export default FanGroup;

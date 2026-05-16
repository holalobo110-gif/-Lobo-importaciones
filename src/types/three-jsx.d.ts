import { Object3DNode } from "@react-three/fiber";
import type * as Three from "three";

declare global {
  namespace JSX {
    interface IntrinsicElements {
      group: Object3DNode<Three.Group, typeof Three.Group>;
      points: Object3DNode<Three.Points, typeof Three.Points>;
      pointsMaterial: any;
      bufferGeometry: any;
      bufferAttribute: any;
      ambientLight: any;
      directionalLight: any;
      pointLight: any;
      mesh: any;
      sphereGeometry: any;
      boxGeometry: any;
      torusGeometry: any;
    }
  }
}

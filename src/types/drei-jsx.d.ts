import type { Object3DNode } from "@react-three/fiber";

declare global {
  namespace JSX {
    interface IntrinsicElements {
      group: any;
      points: any;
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
      primitive: any;
    }
  }
}

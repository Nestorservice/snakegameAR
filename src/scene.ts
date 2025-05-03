/// <reference types="webxr" />


import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import { handleXRHitTest } from "./utils/hitTest";

import {
  AmbientLight,
  DirectionalLight,
  PerspectiveCamera,
  Scene,
  WebGLRenderer,
  XRFrame,
  Matrix4,
  Vector3,
  Quaternion,
  Group
} from "three";

export function createScene(renderer: WebGLRenderer) {
  const scene = new Scene();

  const camera = new PerspectiveCamera();
  const light = new AmbientLight(0xffffff, 0.5);
  const dirLight = new DirectionalLight(0xffffff, 1);
  dirLight.position.set(1, 1, 1).normalize();

  scene.add(light, dirLight);

  let model: Group | null = null;
  let placed = false;

  const loader = new GLTFLoader();
  loader.load("assets/models/sports_car.glb", (gltf) => {
    model = gltf.scene;
    model.visible = false; // On ne l'affiche que lorsqu'il est placé
    scene.add(model);
  });

  // Fonction de rendu de la scène
  const controller = renderer.xr.getController(0);
  scene.add(controller);

  let hitTestSource: XRHitTestSource | null = null;
  let localSpace: XRReferenceSpace | null = null;

  renderer.setAnimationLoop((timestamp, frame) => {
    if (frame && !placed && hitTestSource && localSpace && model) {
      const hitTestResults = frame.getHitTestResults(hitTestSource);

      if (hitTestResults.length > 0) {
        const hit = hitTestResults[0];
        const pose = hit.getPose(localSpace);

        if (pose) {
          const mat = new Matrix4().fromArray(pose.transform.matrix);
          const pos = new Vector3();
          const rot = new Quaternion();
          mat.decompose(pos, rot, new Vector3());

          model.position.copy(pos);
          model.quaternion.copy(rot);
          model.visible = true;
        }
      }
    }

    renderer.render(scene, camera);
  });

  // Demande d'un hit test dès le démarrage XR
  renderer.xr.addEventListener("sessionstart", async () => {
    const session = renderer.xr.getSession();
  
    if (!session) {
      console.warn("XR session non disponible !");
      return;
    }
  
    try {
      const viewerSpace = await session.requestReferenceSpace("viewer");
      hitTestSource = await session.requestHitTestSource({ space: viewerSpace });
      localSpace = await session.requestReferenceSpace("local");
    } catch (error) {
      console.error("Erreur pendant le hit test setup :", error);
      return;
    }
  
    controller.addEventListener("select", () => {
      if (model && model.visible && !placed) {
        placed = true;
        console.log("Modèle placé !");
      }
    });
  });
  

  // Nettoyage à la fin
  renderer.xr.addEventListener("sessionend", () => {
    hitTestSource = null;
    localSpace = null;
    placed = false;
    if (model) model.visible = false;
  });
}

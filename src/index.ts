import { WebGLRenderer } from "three/src/renderers/WebGLRenderer";
import { ARButton } from "three/examples/jsm/webxr/ARButton";
import { createScene } from "./scene";
import {
  browserHasImmersiveArCompatibility,
  displayIntroductionMessage,
  displayUnsupportedBrowserMessage,
} from "./utils/domUtils";

import "./styles.css";

async function initializeXRApp() {
  // Création du renderer WebGL
  const renderer = new WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.xr.enabled = true;

  document.body.appendChild(renderer.domElement);

  // Ajout du bouton WebXR
  document.body.appendChild(ARButton.createButton(renderer, { requiredFeatures: ['hit-test'] }));

  // Création de la scène XR
  createScene(renderer);
}

async function start() {
  const isSupported = await browserHasImmersiveArCompatibility();

  if (isSupported) {
    displayIntroductionMessage();
    initializeXRApp();
  } else {
    displayUnsupportedBrowserMessage();
  }
}

start();

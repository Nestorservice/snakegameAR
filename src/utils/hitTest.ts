import {
  WebGLRenderer,
  XRFrame,
  XRHitTestSource,
  XRReferenceSpace
} from "three";

let hitTestSource: XRHitTestSource | null = null;
let localSpace: XRReferenceSpace | null = null;
let hitTestSourceRequested = false;

export function handleXRHitTest(
  renderer: WebGLRenderer,
  frame: XRFrame,
  onHitTestResultReady: (hitPoseMatrix: Float32Array) => void,
  onHitTestResultEmpty: () => void,
) {
  const session = renderer.xr.getSession();
  if (!session) return;

  // Création du hitTestSource une seule fois
  if (!hitTestSourceRequested) {
    session.requestReferenceSpace('viewer').then((refSpace) => {
      session.requestHitTestSource({ space: refSpace }).then((source) => {
        hitTestSource = source;
      });
    });

    session.requestReferenceSpace('local').then((refSpace) => {
      localSpace = refSpace;
    });

    hitTestSourceRequested = true;

    session.addEventListener('end', () => {
      hitTestSourceRequested = false;
      hitTestSource = null;
      localSpace = null;
    });
  }

  if (!hitTestSource || !localSpace) {
    onHitTestResultEmpty();
    return;
  }

  const hitTestResults = frame.getHitTestResults(hitTestSource);

  if (hitTestResults.length > 0) {
    const hit = hitTestResults[0];
    const pose = hit.getPose(localSpace);

    if (pose) {
      onHitTestResultReady(pose.transform.matrix);
    } else {
      onHitTestResultEmpty();
    }
  } else {
    onHitTestResultEmpty();
  }
}

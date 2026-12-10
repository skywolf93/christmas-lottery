/* esbuild entry: bundle three + GLTFLoader into renderer/vendor/santa3d-bundle.js
   (renderer is classic scripts under CSP script-src 'self'; no nodeIntegration) */
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
window.SantaThree = { THREE, GLTFLoader };
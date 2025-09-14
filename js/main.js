
// import * as THREE from "https://cdn.skypack.dev/three@0.129.0";
// import { OrbitControls } from "https://cdn.skypack.dev/three@0.129.0/examples/jsm/controls/OrbitControls.js";

// // Planet objects
// let scene, camera, renderer, controls, skybox;
// let planet_sun, planet_mercury, planet_venus, planet_earth, planet_mars, planet_jupiter, planet_saturn, planet_uranus, planet_neptune;

// // Orbit radii
// let mercury_orbit_radius = 50;
// let venus_orbit_radius = 60;
// let earth_orbit_radius = 70;
// let mars_orbit_radius = 80;
// let jupiter_orbit_radius = 100;
// let saturn_orbit_radius = 120;
// let uranus_orbit_radius = 140;
// let neptune_orbit_radius = 160;

// // Planet speed control
// const planetSpeeds = {
//   mercury: { rotation: 0.005, revolution: 2 },
//   venus: { rotation: 0.005, revolution: 1.5 },
//   earth: { rotation: 0.005, revolution: 1 },
//   mars: { rotation: 0.005, revolution: 0.8 },
//   jupiter: { rotation: 0.005, revolution: 0.7 },
//   saturn: { rotation: 0.005, revolution: 0.6 },
//   uranus: { rotation: 0.005, revolution: 0.5 },
//   neptune: { rotation: 0.005, revolution: 0.4 },
// };

// function createMaterialArray() {
//   const skyboxImagepaths = [
//     '../img/skybox/space_ft.png', '../img/skybox/space_bk.png',
//     '../img/skybox/space_up.png', '../img/skybox/space_dn.png',
//     '../img/skybox/space_rt.png', '../img/skybox/space_lf.png'
//   ];
//   return skyboxImagepaths.map((image) => {
//     let texture = new THREE.TextureLoader().load(image);
//     return new THREE.MeshBasicMaterial({ map: texture, side: THREE.BackSide });
//   });
// }

// function setSkyBox() {
//   const materialArray = createMaterialArray();
//   let skyboxGeo = new THREE.BoxGeometry(1000, 1000, 1000);
//   skybox = new THREE.Mesh(skyboxGeo, materialArray);
//   scene.add(skybox);
// }

// function loadPlanetTexture(texture, radius, widthSegments, heightSegments, meshType) {
//   const geometry = new THREE.SphereGeometry(radius, widthSegments, heightSegments);
//   const loader = new THREE.TextureLoader();
//   const planetTexture = loader.load(texture);
//   const material = meshType == 'standard' ?
//     new THREE.MeshStandardMaterial({ map: planetTexture }) :
//     new THREE.MeshBasicMaterial({ map: planetTexture });

//   return new THREE.Mesh(geometry, material);
// }

// function createRing(innerRadius) {
//   let outerRadius = innerRadius - 0.1;
//   const geometry = new THREE.RingGeometry(innerRadius, outerRadius, 100);
//   const material = new THREE.MeshBasicMaterial({ color: '#ffffff', side: THREE.DoubleSide });
//   const mesh = new THREE.Mesh(geometry, material);
//   scene.add(mesh);
//   mesh.rotation.x = Math.PI / 2;
//   return mesh;
// }

// function init() {
//   scene = new THREE.Scene();
//   camera = new THREE.PerspectiveCamera(85, window.innerWidth / window.innerHeight, 0.1, 1000);

//   setSkyBox();

//   planet_sun = loadPlanetTexture("../img/sun_hd.jpg", 20, 100, 100, 'basic');
//   planet_mercury = loadPlanetTexture("../img/mercury_hd.jpg", 2, 100, 100, 'standard');
//   planet_venus = loadPlanetTexture("../img/venus_hd.jpg", 3, 100, 100, 'standard');
//   planet_earth = loadPlanetTexture("../img/earth_hd.jpg", 4, 100, 100, 'standard');
//   planet_mars = loadPlanetTexture("../img/mars_hd.jpg", 3.5, 100, 100, 'standard');
//   planet_jupiter = loadPlanetTexture("../img/jupiter_hd.jpg", 10, 100, 100, 'standard');
//   planet_saturn = loadPlanetTexture("../img/saturn_hd.jpg", 8, 100, 100, 'standard');
//   planet_uranus = loadPlanetTexture("../img/uranus_hd.jpg", 6, 100, 100, 'standard');
//   planet_neptune = loadPlanetTexture("../img/neptune_hd.jpg", 5, 100, 100, 'standard');

//   scene.add(planet_sun, planet_mercury, planet_venus, planet_earth, planet_mars, planet_jupiter, planet_saturn, planet_uranus, planet_neptune);

//   const sunLight = new THREE.PointLight(0xffffff, 1, 0);
//   sunLight.position.copy(planet_sun.position);
//   scene.add(sunLight);

//   createRing(mercury_orbit_radius);
//   createRing(venus_orbit_radius);
//   createRing(earth_orbit_radius);
//   createRing(mars_orbit_radius);
//   createRing(jupiter_orbit_radius);
//   createRing(saturn_orbit_radius);
//   createRing(uranus_orbit_radius);
//   createRing(neptune_orbit_radius);

//   renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
//   renderer.setSize(window.innerWidth, window.innerHeight);
//   document.body.appendChild(renderer.domElement);
//   renderer.domElement.id = "c";

//   controls = new OrbitControls(camera, renderer.domElement);
//   controls.minDistance = 12;
//   controls.maxDistance = 1000;
//   camera.position.z = 100;

//   // GUI controls
//   const gui = new dat.GUI();
//   const planets = Object.keys(planetSpeeds);
//   planets.forEach(name => {
//     const folder = gui.addFolder(name.toUpperCase());
//     folder.add(planetSpeeds[name], 'rotation', 0, 0.05).step(0.001).name("Rotation Speed");
//     folder.add(planetSpeeds[name], 'revolution', 0, 5).step(0.1).name("Revolution Speed");
//   });
// }

// function planetRevolver(time, planet, orbitRadius, planetName) {
//   let speed = planetSpeeds[planetName].revolution;
//   let orbitSpeedMultiplier = 0.001;
//   const planetAngle = time * orbitSpeedMultiplier * speed;
//   planet.position.x = planet_sun.position.x + orbitRadius * Math.cos(planetAngle);
//   planet.position.z = planet_sun.position.z + orbitRadius * Math.sin(planetAngle);
// }

// function animate(time) {
//   requestAnimationFrame(animate);

//   planet_mercury.rotation.y += planetSpeeds.mercury.rotation;
//   planet_venus.rotation.y += planetSpeeds.venus.rotation;
//   planet_earth.rotation.y += planetSpeeds.earth.rotation;
//   planet_mars.rotation.y += planetSpeeds.mars.rotation;
//   planet_jupiter.rotation.y += planetSpeeds.jupiter.rotation;
//   planet_saturn.rotation.y += planetSpeeds.saturn.rotation;
//   planet_uranus.rotation.y += planetSpeeds.uranus.rotation;
//   planet_neptune.rotation.y += planetSpeeds.neptune.rotation;
//   planet_sun.rotation.y += 0.005;

//   planetRevolver(time, planet_mercury, mercury_orbit_radius, 'mercury');
//   planetRevolver(time, planet_venus, venus_orbit_radius, 'venus');
//   planetRevolver(time, planet_earth, earth_orbit_radius, 'earth');
//   planetRevolver(time, planet_mars, mars_orbit_radius, 'mars');
//   planetRevolver(time, planet_jupiter, jupiter_orbit_radius, 'jupiter');
//   planetRevolver(time, planet_saturn, saturn_orbit_radius, 'saturn');
//   planetRevolver(time, planet_uranus, uranus_orbit_radius, 'uranus');
//   planetRevolver(time, planet_neptune, neptune_orbit_radius, 'neptune');

//   controls.update();
//   renderer.render(scene, camera);
// }

// function onWindowResize() {
//   camera.aspect = window.innerWidth / window.innerHeight;
//   camera.updateProjectionMatrix();
//   renderer.setSize(window.innerWidth, window.innerHeight);
// }

// window.addEventListener("resize", onWindowResize, false);
// init();
// animate(0);
import * as THREE from "https://cdn.skypack.dev/three@0.129.0";
import { OrbitControls } from "https://cdn.skypack.dev/three@0.129.0/examples/jsm/controls/OrbitControls.js";

// Planet objects
let scene, camera, renderer, controls, skybox;
let planet_sun, planet_mercury, planet_venus, planet_earth, planet_mars, planet_jupiter, planet_saturn, planet_uranus, planet_neptune;

// Orbit radii
let mercury_orbit_radius = 50;
let venus_orbit_radius = 60;
let earth_orbit_radius = 70;
let mars_orbit_radius = 80;
let jupiter_orbit_radius = 100;
let saturn_orbit_radius = 120;
let uranus_orbit_radius = 140;
let neptune_orbit_radius = 160;

// Planet speed control
const planetSpeeds = {
  mercury: { rotation: 0.005, revolution: 2 },
  venus: { rotation: 0.005, revolution: 1.5 },
  earth: { rotation: 0.005, revolution: 1 },
  mars: { rotation: 0.005, revolution: 0.8 },
  jupiter: { rotation: 0.005, revolution: 0.7 },
  saturn: { rotation: 0.005, revolution: 0.6 },
  uranus: { rotation: 0.005, revolution: 0.5 },
  neptune: { rotation: 0.005, revolution: 0.4 },
};

// Light/dark mode control
let skyboxMode = { mode: "Dark" }; // "Dark" or "Light"

// ========== SKYBOX ==========

function createMaterialArray(mode) {
  const basePath = "../img/skybox/";
  const prefix = mode === "Light" ? "space_l" : "space";
  const skyboxImagepaths = [
    `${basePath}${prefix}_ft.png`,
    `${basePath}${prefix}_bk.png`,
    `${basePath}${prefix}_up.png`,
    `${basePath}${prefix}_dn.png`,
    `${basePath}${prefix}_rt.png`,
    `${basePath}${prefix}_lf.png`,
  ];

  return skyboxImagepaths.map((image) => {
    let texture = new THREE.TextureLoader().load(image);
    return new THREE.MeshBasicMaterial({ map: texture, side: THREE.BackSide });
  });
}

function setSkyBox() {
  if (skybox) {
    scene.remove(skybox);
    skybox.geometry.dispose();
    skybox.material.forEach((mat) => mat.dispose());
  }

  const materialArray = createMaterialArray(skyboxMode.mode);
  const skyboxGeo = new THREE.BoxGeometry(1000, 1000, 1000);
  skybox = new THREE.Mesh(skyboxGeo, materialArray);
  scene.add(skybox);
}

// ========== PLANETS ==========

function loadPlanetTexture(texture, radius, widthSegments, heightSegments, meshType) {
  const geometry = new THREE.SphereGeometry(radius, widthSegments, heightSegments);
  const loader = new THREE.TextureLoader();
  const planetTexture = loader.load(texture);
  const material = meshType == 'standard'
    ? new THREE.MeshStandardMaterial({ map: planetTexture })
    : new THREE.MeshBasicMaterial({ map: planetTexture });

  return new THREE.Mesh(geometry, material);
}

function createRing(innerRadius) {
  let outerRadius = innerRadius - 0.1;
  const geometry = new THREE.RingGeometry(innerRadius, outerRadius, 100);
  const material = new THREE.MeshBasicMaterial({ color: '#ffffff', side: THREE.DoubleSide });
  const mesh = new THREE.Mesh(geometry, material);
  scene.add(mesh);
  mesh.rotation.x = Math.PI / 2;
  return mesh;
}

// ========== INIT FUNCTION ==========

function init() {
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(85, window.innerWidth / window.innerHeight, 0.1, 1000);

  setSkyBox();

  planet_sun = loadPlanetTexture("../img/sun_hd.jpg", 20, 100, 100, 'basic');
  planet_mercury = loadPlanetTexture("../img/mercury_hd.jpg", 2, 100, 100, 'standard');
  planet_venus = loadPlanetTexture("../img/venus_hd.jpg", 3, 100, 100, 'standard');
  planet_earth = loadPlanetTexture("../img/earth_hd.jpg", 4, 100, 100, 'standard');
  planet_mars = loadPlanetTexture("../img/mars_hd.jpg", 3.5, 100, 100, 'standard');
  planet_jupiter = loadPlanetTexture("../img/jupiter_hd.jpg", 10, 100, 100, 'standard');
  planet_saturn = loadPlanetTexture("../img/saturn_hd.jpg", 8, 100, 100, 'standard');
  planet_uranus = loadPlanetTexture("../img/uranus_hd.jpg", 6, 100, 100, 'standard');
  planet_neptune = loadPlanetTexture("../img/neptune_hd.jpg", 5, 100, 100, 'standard');

  scene.add(planet_sun, planet_mercury, planet_venus, planet_earth, planet_mars, planet_jupiter, planet_saturn, planet_uranus, planet_neptune);

  const sunLight = new THREE.PointLight(0xffffff, 1, 0);
  sunLight.position.copy(planet_sun.position);
  scene.add(sunLight);

  createRing(mercury_orbit_radius);
  createRing(venus_orbit_radius);
  createRing(earth_orbit_radius);
  createRing(mars_orbit_radius);
  createRing(jupiter_orbit_radius);
  createRing(saturn_orbit_radius);
  createRing(uranus_orbit_radius);
  createRing(neptune_orbit_radius);

  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  document.body.appendChild(renderer.domElement);
  renderer.domElement.id = "c";

  controls = new OrbitControls(camera, renderer.domElement);
  controls.minDistance = 12;
  controls.maxDistance = 1000;
  camera.position.z = 100;

  // ========== GUI CONTROLS ==========
  const gui = new dat.GUI();

  const planets = Object.keys(planetSpeeds);
  planets.forEach(name => {
    const folder = gui.addFolder(name.toUpperCase());
    folder.add(planetSpeeds[name], 'rotation', 0, 0.05).step(0.001).name("Rotation Speed");
    folder.add(planetSpeeds[name], 'revolution', 0, 5).step(0.1).name("Revolution Speed");
  });

  gui.add(skyboxMode, 'mode', ['Dark', 'Light']).name("Background Mode").onChange(() => {
    setSkyBox();
  });
}

// ========== ANIMATION ==========

function planetRevolver(time, planet, orbitRadius, planetName) {
  let speed = planetSpeeds[planetName].revolution;
  let orbitSpeedMultiplier = 0.001;
  const planetAngle = time * orbitSpeedMultiplier * speed;
  planet.position.x = planet_sun.position.x + orbitRadius * Math.cos(planetAngle);
  planet.position.z = planet_sun.position.z + orbitRadius * Math.sin(planetAngle);
}

function animate(time) {
  requestAnimationFrame(animate);

  planet_mercury.rotation.y += planetSpeeds.mercury.rotation;
  planet_venus.rotation.y += planetSpeeds.venus.rotation;
  planet_earth.rotation.y += planetSpeeds.earth.rotation;
  planet_mars.rotation.y += planetSpeeds.mars.rotation;
  planet_jupiter.rotation.y += planetSpeeds.jupiter.rotation;
  planet_saturn.rotation.y += planetSpeeds.saturn.rotation;
  planet_uranus.rotation.y += planetSpeeds.uranus.rotation;
  planet_neptune.rotation.y += planetSpeeds.neptune.rotation;
  planet_sun.rotation.y += 0.005;

  planetRevolver(time, planet_mercury, mercury_orbit_radius, 'mercury');
  planetRevolver(time, planet_venus, venus_orbit_radius, 'venus');
  planetRevolver(time, planet_earth, earth_orbit_radius, 'earth');
  planetRevolver(time, planet_mars, mars_orbit_radius, 'mars');
  planetRevolver(time, planet_jupiter, jupiter_orbit_radius, 'jupiter');
  planetRevolver(time, planet_saturn, saturn_orbit_radius, 'saturn');
  planetRevolver(time, planet_uranus, uranus_orbit_radius, 'uranus');
  planetRevolver(time, planet_neptune, neptune_orbit_radius, 'neptune');

  controls.update();
  renderer.render(scene, camera);
}

function onWindowResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

window.addEventListener("resize", onWindowResize, false);
init();
animate(0);

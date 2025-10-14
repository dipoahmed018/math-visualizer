import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

function main() {

	const canvas = document.querySelector('#c') as HTMLCanvasElement;
	const renderer = new THREE.WebGLRenderer({ antialias: true, canvas });
	const gridHelper = new THREE.GridHelper(4, 4);

	const fov = 75;
	const aspect = 2; // the canvas default
	const near = 0.1;
	const far = 100;
	const camera = new THREE.PerspectiveCamera(fov, aspect, near, far);
	camera.position.z = 5;
	const controls = new OrbitControls(camera, renderer.domElement);
	controls.enableDamping = true; // smooth motion
	controls.dampingFactor = 0.05;

	const scene = new THREE.Scene();
	scene.add(gridHelper);

	{

		// const color = 0xFFFFFF;
		// const intensity = 3;
		// const light = new THREE.DirectionalLight(color, intensity);
		// light.position.set(- 1, 2, 4);
		// scene.add(light);

	}

	const [vertices, sides] = (function createCircle(radius, verticesCount) {
		if (verticesCount < 3) {
			throw new Error('Vertices count must be greater than 2');
		}

		const rowGaps = Array.from({ length: verticesCount }, (_, i) => i * Math.PI * 2 / (verticesCount - 1));
		const colGaps = Array.from({ length: verticesCount }, (_, i) => i * Math.PI / (verticesCount - 1));
		const vertices: Float32Array = new Float32Array(verticesCount * verticesCount * 3);

		
		rowGaps.forEach((rgap, i) => {
			colGaps.forEach((cgap, j) => {
				const startIndex = verticesCount * i * 3 + j * 3;
				vertices[startIndex] = Math.cos(cgap) * radius;
				vertices[startIndex + 1] = Math.sin(rgap) * Math.sin(cgap) * radius;
				vertices[startIndex + 2] = Math.sin(cgap) * Math.cos(rgap) * radius;
			})
		})

		const sides = new Uint16Array([0, 15, 1])
		// for (let i = 0; i < verticesCount - 1; i++) {
		// 	for (let j = 0; j < verticesCount - 1; j++) {
		// 		if(j == 0) {

		// 		} else if(j == verticesCount - 1) {

		// 		}
		// 	}
		// }


		return [vertices, sides];
	})(1, 14);


	const geometry = new THREE.BufferGeometry();
	geometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
	geometry.setIndex(new THREE.BufferAttribute(sides, 1))


	const mesh = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ color: 0x00ff00 }))
	const line = new THREE.Line(geometry, new THREE.LineBasicMaterial({ color: 0x00ff00 }))
	// const points = new THREE.Points(geometry, new THREE.PointsMaterial({ color: 0x00ff00, size: 0.05 }))

	// scene.add(points);
	scene.add(line)
	scene.add(mesh)

	function resizeRendererToDisplaySize(renderer) {

		const canvas = renderer.domElement;
		const width = window.innerWidth / 2;
		const height = window.innerHeight / 2;
		if (canvas.width !== width || canvas.height !== height) {
			renderer.setSize(width, height, false);
			return true;
		}
		return false;
	}

	function render(time) {

		time *= 0.001;
		// mesh.rotation.x = time * 3;

		if (resizeRendererToDisplaySize(renderer)) {

			const canvas = renderer.domElement;
			camera.aspect = canvas.clientWidth / canvas.clientHeight;
			camera.updateProjectionMatrix();

		}

		// mesh.rotation.z = time * 2;
		// mesh.rotation.y = time * 2;

		// cubes.forEach((cube, ndx) => {

		// 	const speed = 1 + ndx * .1;
		// 	const rot = time * speed;
		// 	cube.rotation.x = rot;
		// 	cube.rotation.y = rot;

		// });

		controls.update();
		renderer.render(scene, camera);

		requestAnimationFrame(render);

	}

	requestAnimationFrame(render);

}

main();

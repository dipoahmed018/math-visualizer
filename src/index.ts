import * as THREE from 'three';

function main() {

	const canvas = document.querySelector('#c') as HTMLCanvasElement;
	const renderer = new THREE.WebGLRenderer({ antialias: true, canvas });

	const fov = 75;
	const aspect = 2; // the canvas default
	const near = 0.1;
	const far = 100;
	const camera = new THREE.PerspectiveCamera(fov, aspect, near, far);
	camera.position.z = 5;

	const scene = new THREE.Scene();

	{

		// const color = 0xFFFFFF;
		// const intensity = 3;
		// const light = new THREE.DirectionalLight(color, intensity);
		// light.position.set(- 1, 2, 4);
		// scene.add(light);

	}

	const vertices = new Float32Array([
		0, 0, 0,
		0, 1, 0,
		1, 0, 0,
		1, 1, 0,

		0, 0, 1,
		0, 1, 1,
		1, 0, 1,
		1, 1, 1,
	]);

	const indices = [
		// front side
		0, 3, 1,
		0, 2, 3,

		// back side
		4, 7, 5,
		4, 6, 7,

		// left side
		0, 4, 1,
		4, 5, 1,

		// right side
		2, 6, 3,
		7, 3, 6,

		// top side
		1, 5, 7,
		1, 7, 3,

		// bottom side
		0, 4, 6,
		2, 0, 6
	]

	const geometry = new THREE.BufferGeometry();
	geometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
	geometry.setIndex(indices);
	const material = new THREE.MeshBasicMaterial({ color: 0x00ff00, wireframe: false });
	const mesh = new THREE.Mesh(geometry, material);

	scene.add(mesh);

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
		mesh.rotation.x = time * 3;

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

		renderer.render(scene, camera);

		requestAnimationFrame(render);

	}

	requestAnimationFrame(render);

}

main();

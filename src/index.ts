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

	const vertices = (function createCircle(radius, verticesCount) {
		if (verticesCount < 3) {
			throw new Error('Vertices count must be greater than 2');
		}
		const vertices: Float32Array = new Float32Array(verticesCount * verticesCount);

		const gap = Math.PI * 2 / verticesCount;

		for (let r = 0; r < Math.PI; r += gap) {
			const gapY = Math.sin(r) * 2 / verticesCount;
			for (let i = 0; i < verticesCount; i++) {

				let x1 = Math.cos(r) * radius;
				let x2 = Math.cos(r) * radius * 2;

				let z1 = Math.sin(r) * radius;
				let z2 = Math.sin(r) * 2;

				let y1 = Math.sin(r) - gapY * r;
				let y2 = Math.sin(r) - gapY * r * -1;

				const startIndex = i * 6;
				vertices[startIndex] = x1;
				vertices[startIndex + 2] = y1
				vertices[startIndex + 1] = z1;

				vertices[startIndex + 3] = x2;
				vertices[startIndex + 5] = y2;
				vertices[startIndex + 4] = z2;
			}
		}


		return vertices;
	})(1, 100);

	console.log(vertices)

	const geometry = new THREE.BufferGeometry();
	geometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3));


	const material = new THREE.PointsMaterial({ color: 0x00ff00, size: 0.5 });
	// const mesh = new THREE.Mesh(geometry, material);
	const points = new THREE.Points(geometry, material)

	scene.add(points);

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

		renderer.render(scene, camera);

		requestAnimationFrame(render);

	}

	requestAnimationFrame(render);

}

main();

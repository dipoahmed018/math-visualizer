import { BoxGeometry, BufferGeometry, Line, LineBasicMaterial, Mesh, MeshBasicMaterial, PerspectiveCamera, Scene, Vector3, WebGLRenderer } from 'three'

const scene = new Scene()
const camera = new PerspectiveCamera(75, window.innerWidth / window.innerHeight, 1, 500)

camera.position.set(0, 0, 100)
camera.lookAt(0, 0, 0)



const material = new LineBasicMaterial({ color: 0x0000ff });
const points: Vector3[] = [];
points.push(new Vector3(-10, 0, 0));
points.push(new Vector3(0, 10, 0));
points.push(new Vector3(10, 0, 0));
const geometry = new BufferGeometry().setFromPoints(points);

const line = new Line(geometry, material)

scene.add(line)



const generateFrames = () => {
    // cube.rotation.x += 0.01;
    // cube.rotation.y += 0.01;

    renderer.render(scene, camera)
}
const renderer = new WebGLRenderer()
renderer.setSize(window.innerWidth, window.innerHeight)
renderer.setAnimationLoop(generateFrames);

document.body.appendChild(renderer.domElement)
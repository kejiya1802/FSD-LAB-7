import 'aframe'
import classroom from './assets/classroom.jpg'

function VRScene() {
  return (
    <a-scene vr-mode-ui="enabled: true">

      {/* Assets */}
      <a-assets>
        <img id="classroom" src={classroom} />
      </a-assets>

      {/* 360 Image as Sky */}
      <a-sky src="#classroom" rotation="0 -90 0"></a-sky>

      {/* Camera (your position) */}
      <a-entity camera position="0 1.6 0" look-controls></a-entity>

    </a-scene>
  )
}

export default function App() {
  return <VRScene />
}


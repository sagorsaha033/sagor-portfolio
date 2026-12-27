import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useReducedMotion } from 'framer-motion'

function Mesh({ still }) {
  const ref = useRef()
  useFrame((s, d) => {
    if (still) return
    ref.current.rotation.y += d * .15
    ref.current.rotation.x = s.pointer.y * .3
  })
  return <mesh ref={ref}><icosahedronGeometry args={[2.3, 2]} /><meshBasicMaterial color="#8B5CF6" wireframe transparent opacity={.3} /></mesh>
}
export default function HoloSphere() {
  const still = useReducedMotion()
  return <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 5] }}><Mesh still={still} /></Canvas>
}

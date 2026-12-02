import { useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Points, PointMaterial, PerspectiveCamera } from '@react-three/drei'
import { useScroll, useTransform } from 'framer-motion'
import * as random from 'maath/random/dist/maath-random.esm'

function StarField(props) {
    const whiteRef = useRef()
    const cyanRef = useRef()

    // Dense field of smaller, crisp stars (lengths must be multiples of 3 for stride=3)
    const whiteStars = useMemo(
        () => random.inSphere(new Float32Array(4500 * 3), { radius: 1.7 }),
        []
    )
    const cyanStars = useMemo(
        () => random.inSphere(new Float32Array(1500 * 3), { radius: 1.7 }),
        []
    )

    useFrame((state, delta) => {
        const clampedDelta = Math.min(delta, 0.05)
        if (whiteRef.current) {
            whiteRef.current.rotation.x -= clampedDelta / 32
            whiteRef.current.rotation.y -= clampedDelta / 42
        }
        if (cyanRef.current) {
            cyanRef.current.rotation.x -= clampedDelta / 26
            cyanRef.current.rotation.y -= clampedDelta / 36
        }
    })

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={whiteRef} positions={whiteStars} stride={3} frustumCulled {...props}>
                <PointMaterial
                    transparent
                    color="#ffffff"
                    size={0.0055}
                    sizeAttenuation={true}
                    depthWrite={false}
                    opacity={0.72}
                />
            </Points>
            <Points ref={cyanRef} positions={cyanStars} stride={3} frustumCulled {...props}>
                <PointMaterial
                    transparent
                    color="#00f3ff"
                    size={0.0048}
                    sizeAttenuation={true}
                    depthWrite={false}
                    opacity={0.45}
                />
            </Points>
        </group>
    )
}

function ReactiveGrid() {
    const { scrollYProgress } = useScroll()
    const gridRef = useRef()

    // Smooth scroll reaction
    const rotationX = useTransform(scrollYProgress, [0, 1], [Math.PI / 4, Math.PI / 6])
    const positionY = useTransform(scrollYProgress, [0, 1], [-1.1, -1.5])

    useEffect(() => {
        if (gridRef.current && gridRef.current.material) {
            gridRef.current.material.transparent = true
            gridRef.current.material.opacity = 0.12
        }
    }, [])

    useFrame((state) => {
        if (gridRef.current) {
            gridRef.current.rotation.x = rotationX.get()
            gridRef.current.position.y = positionY.get()
            // Subtle breathing effect
            gridRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.2) * 0.02
        }
    })

    return (
        <gridHelper
            ref={gridRef}
            args={[20, 40, 0x00f3ff, 0x00f3ff]}
            position={[0, -1.1, -2.2]}
            rotation={[Math.PI / 4, 0, 0]}
        />
    )
}

const Background3D = () => {
    return (
        <div className="fixed inset-0 -z-10 bg-[#020205] pointer-events-none">
            <Canvas
                dpr={[1, 1.5]}
                gl={{ antialias: false, powerPreference: 'high-performance', alpha: false }}
                style={{ pointerEvents: 'none' }}
            >
                <PerspectiveCamera makeDefault position={[0, 0, 2.3]} fov={68} />
                <color attach="background" args={['#020205']} />

                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} color="#00f3ff" />

                <StarField />
                <ReactiveGrid />

                {/* Visual Depth Gradients */}
                <fog attach="fog" args={['#020205', 1.5, 6.5]} />
            </Canvas>

            {/* Subtle Global Ambient Glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(0,243,255,0.045),transparent_70%)] pointer-events-none" />
        </div>
    )
}

export default Background3D

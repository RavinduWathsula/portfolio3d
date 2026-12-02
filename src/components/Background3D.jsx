import { useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { PointMaterial, PerspectiveCamera } from '@react-three/drei'
import { useScroll, useTransform } from 'framer-motion'
import * as THREE from 'three'

// Pure deterministic PRNG so particle layouts are reproducible and lint-clean
function createRng(seed) {
    let state = seed >>> 0
    return () => {
        state = (state + 0x6d2b79f5) | 0
        let t = Math.imul(state ^ (state >>> 15), 1 | state)
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296
    }
}

const ACCENT_PALETTE = [
    new THREE.Color('#00f3ff'), // Electric Cyan
    new THREE.Color('#3b82f6'), // Cobalt Blue
    new THREE.Color('#bc13fe'), // Neon Purple
    new THREE.Color('#ec4899'), // Luminous Magenta
    new THREE.Color('#34d399'), // Emerald Accent
]

function DeepStarField({ mouseRef }) {
    const tiltRef = useRef()
    const spinRef = useRef()
    const count = 3600

    const positions = useMemo(() => {
        const rand = createRng(101)
        const arr = new Float32Array(count * 3)
        for (let i = 0; i < count; i++) {
            const u = rand()
            const v = rand()
            const theta = u * 2 * Math.PI
            const phi = Math.acos(2 * v - 1)
            const r = 1.2 + Math.cbrt(rand()) * 2.2
            arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
            arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
            arr[i * 3 + 2] = r * Math.cos(phi) - 1.0
        }
        return arr
    }, [])

    useFrame((_, delta) => {
        const dt = Math.min(delta, 0.05)
        if (spinRef.current) {
            spinRef.current.rotation.y += dt * 0.025
            spinRef.current.rotation.x += dt * 0.012
        }
        if (tiltRef.current) {
            const targetX = (mouseRef.current.y || 0) * 0.08
            const targetY = (mouseRef.current.x || 0) * 0.08
            tiltRef.current.rotation.x = THREE.MathUtils.lerp(tiltRef.current.rotation.x, targetX, 0.04)
            tiltRef.current.rotation.y = THREE.MathUtils.lerp(tiltRef.current.rotation.y, targetY, 0.04)
        }
    })

    return (
        <group ref={tiltRef}>
            <group ref={spinRef}>
                <points frustumCulled={false}>
                    <bufferGeometry>
                        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
                    </bufferGeometry>
                    <PointMaterial
                        transparent
                        color="#ffffff"
                        size={0.0085}
                        sizeAttenuation={true}
                        depthWrite={false}
                        opacity={0.82}
                    />
                </points>
            </group>
        </group>
    )
}

function MovingWhiteDots() {
    const geomRef = useRef()
    const count = 1600

    const { positions, speeds, phases } = useMemo(() => {
        const rand = createRng(2026)
        const pos = new Float32Array(count * 3)
        const spd = new Float32Array(count)
        const phs = new Float32Array(count)

        for (let i = 0; i < count; i++) {
            pos[i * 3] = (rand() - 0.5) * 6.4
            pos[i * 3 + 1] = (rand() - 0.5) * 4.4
            pos[i * 3 + 2] = (rand() - 0.5) * 2.6 - 0.6
            spd[i] = 0.08 + rand() * 0.16
            phs[i] = rand() * Math.PI * 2
        }
        return { positions: pos, speeds: spd, phases: phs }
    }, [])

    useFrame((state, delta) => {
        if (!geomRef.current) return
        const dt = Math.min(delta, 0.05)
        const t = state.clock.elapsedTime
        const attr = geomRef.current.attributes.position
        const arr = attr.array

        for (let i = 0; i < count; i++) {
            const idx = i * 3
            const speed = speeds[i]
            const phase = phases[i]

            // Smooth upward & diagonal drift with subtle organic sway
            arr[idx] += (speed * 0.38 + Math.sin(t * 0.5 + phase) * 0.03) * dt
            arr[idx + 1] += speed * dt

            if (arr[idx] > 3.2) arr[idx] = -3.2
            if (arr[idx] < -3.2) arr[idx] = 3.2
            if (arr[idx + 1] > 2.2) arr[idx + 1] = -2.2
        }
        attr.needsUpdate = true
    })

    return (
        <points frustumCulled={false}>
            <bufferGeometry ref={geomRef}>
                <bufferAttribute attach="attributes-position" args={[positions, 3]} />
            </bufferGeometry>
            <PointMaterial
                transparent
                color="#ffffff"
                size={0.011}
                sizeAttenuation={true}
                depthWrite={false}
                opacity={0.92}
                blending={THREE.AdditiveBlending}
            />
        </points>
    )
}

function ColorfulSparkles() {
    const geomRef = useRef()
    const count = 900

    const { positions, colors, speeds } = useMemo(() => {
        const rand = createRng(777)
        const pos = new Float32Array(count * 3)
        const col = new Float32Array(count * 3)
        const spd = new Float32Array(count)

        for (let i = 0; i < count; i++) {
            pos[i * 3] = (rand() - 0.5) * 6.0
            pos[i * 3 + 1] = (rand() - 0.5) * 4.2
            pos[i * 3 + 2] = (rand() - 0.5) * 2.4 - 0.7

            const c = ACCENT_PALETTE[Math.floor(rand() * ACCENT_PALETTE.length)]
            col[i * 3] = c.r
            col[i * 3 + 1] = c.g
            col[i * 3 + 2] = c.b

            spd[i] = 0.05 + rand() * 0.1
        }
        return { positions: pos, colors: col, speeds: spd }
    }, [])

    useFrame((_, delta) => {
        if (!geomRef.current) return
        const dt = Math.min(delta, 0.05)
        const attr = geomRef.current.attributes.position
        const arr = attr.array

        for (let i = 0; i < count; i++) {
            const idx = i * 3
            arr[idx] -= speeds[i] * 0.25 * dt
            arr[idx + 1] += speeds[i] * 0.7 * dt

            if (arr[idx] < -3.0) arr[idx] = 3.0
            if (arr[idx + 1] > 2.1) arr[idx + 1] = -2.1
        }
        attr.needsUpdate = true
    })

    return (
        <points frustumCulled={false}>
            <bufferGeometry ref={geomRef}>
                <bufferAttribute attach="attributes-position" args={[positions, 3]} />
                <bufferAttribute attach="attributes-color" args={[colors, 3]} />
            </bufferGeometry>
            <PointMaterial
                transparent
                vertexColors
                size={0.0095}
                sizeAttenuation={true}
                depthWrite={false}
                opacity={0.78}
                blending={THREE.AdditiveBlending}
            />
        </points>
    )
}

function AuroraWave() {
    const geomRef = useRef()
    const groupRef = useRef()
    const { scrollYProgress } = useScroll()
    const waveTilt = useTransform(scrollYProgress, [0, 1], [-0.42, -0.22])

    const cols = 68
    const rows = 26
    const count = cols * rows

    const { positions, colors } = useMemo(() => {
        const pos = new Float32Array(count * 3)
        const col = new Float32Array(count * 3)
        const c1 = new THREE.Color('#00f3ff')
        const c2 = new THREE.Color('#6366f1')
        const c3 = new THREE.Color('#bc13fe')
        const c4 = new THREE.Color('#ec4899')
        const tmp = new THREE.Color()

        let ptr = 0
        for (let ix = 0; ix < cols; ix++) {
            const u = ix / (cols - 1)
            const x = (u - 0.5) * 6.8

            // Smooth multi-stop gradient across the ribbon
            if (u < 0.33) {
                tmp.lerpColors(c1, c2, u / 0.33)
            } else if (u < 0.66) {
                tmp.lerpColors(c2, c3, (u - 0.33) / 0.33)
            } else {
                tmp.lerpColors(c3, c4, (u - 0.66) / 0.34)
            }

            for (let iz = 0; iz < rows; iz++) {
                const v = iz / (rows - 1)
                const z = (v - 0.5) * 2.6

                pos[ptr * 3] = x
                pos[ptr * 3 + 1] = 0
                pos[ptr * 3 + 2] = z

                col[ptr * 3] = tmp.r
                col[ptr * 3 + 1] = tmp.g
                col[ptr * 3 + 2] = tmp.b
                ptr++
            }
        }
        return { positions: pos, colors: col }
    }, [count])

    useFrame((state) => {
        if (!geomRef.current || !groupRef.current) return
        const t = state.clock.elapsedTime * 0.75
        const attr = geomRef.current.attributes.position
        const arr = attr.array

        let ptr = 0
        for (let ix = 0; ix < cols; ix++) {
            const x = arr[ptr * 3]
            for (let iz = 0; iz < rows; iz++) {
                const z = arr[ptr * 3 + 2]
                arr[ptr * 3 + 1] =
                    Math.sin(x * 0.9 + t) * 0.16 +
                    Math.cos(z * 1.3 + t * 0.8) * 0.12
                ptr++
            }
        }
        attr.needsUpdate = true
        groupRef.current.rotation.x = waveTilt.get()
    })

    return (
        <group ref={groupRef} position={[0, -0.78, -1.25]} rotation={[-0.42, 0.08, 0]}>
            <points frustumCulled={false}>
                <bufferGeometry ref={geomRef}>
                    <bufferAttribute attach="attributes-position" args={[positions, 3]} />
                    <bufferAttribute attach="attributes-color" args={[colors, 3]} />
                </bufferGeometry>
                <PointMaterial
                    transparent
                    vertexColors
                    size={0.01}
                    sizeAttenuation={true}
                    depthWrite={false}
                    opacity={0.48}
                    blending={THREE.AdditiveBlending}
                />
            </points>
        </group>
    )
}

function OrbitalAccents() {
    const outerRef = useRef()
    const innerRef = useRef()

    useFrame((_, delta) => {
        const dt = Math.min(delta, 0.05)
        if (outerRef.current) {
            outerRef.current.rotation.z += dt * 0.05
            outerRef.current.rotation.y += dt * 0.03
        }
        if (innerRef.current) {
            innerRef.current.rotation.z -= dt * 0.07
            innerRef.current.rotation.x += dt * 0.025
        }
    })

    return (
        <group position={[0, 0.1, -2.4]}>
            <mesh ref={outerRef} rotation={[1.1, 0.3, 0]}>
                <torusGeometry args={[2.1, 0.0035, 8, 120]} />
                <meshBasicMaterial color="#00f3ff" transparent opacity={0.14} />
            </mesh>
            <mesh ref={innerRef} rotation={[0.7, -0.5, 0.4]}>
                <torusGeometry args={[1.55, 0.003, 8, 100]} />
                <meshBasicMaterial color="#bc13fe" transparent opacity={0.14} />
            </mesh>
        </group>
    )
}

const Background3D = () => {
    const mouseRef = useRef({ x: 0, y: 0 })

    useEffect(() => {
        const handlePointerMove = (e) => {
            mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2
            mouseRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2
        }
        window.addEventListener('pointermove', handlePointerMove, { passive: true })
        return () => window.removeEventListener('pointermove', handlePointerMove)
    }, [])

    return (
        <div className="fixed inset-0 -z-10 bg-[#03040c] overflow-hidden pointer-events-none">
            {/* Multi-Layered Colorful Aurora Ambient Glow (Pure CSS Gradients, Zero Blur Cost) */}
            <div
                className="absolute -top-[25%] -left-[15%] w-[75vw] h-[75vw] max-w-[1000px] max-h-[1000px] rounded-full pointer-events-none animate-aurora-1"
                style={{
                    background:
                        'radial-gradient(circle, rgba(0,243,255,0.16) 0%, rgba(56,189,248,0.08) 38%, transparent 70%)',
                }}
            />
            <div
                className="absolute -top-[10%] -right-[15%] w-[70vw] h-[70vw] max-w-[950px] max-h-[950px] rounded-full pointer-events-none animate-aurora-2"
                style={{
                    background:
                        'radial-gradient(circle, rgba(188,19,254,0.18) 0%, rgba(139,92,246,0.08) 40%, transparent 70%)',
                }}
            />
            <div
                className="absolute -bottom-[25%] left-[15%] w-[80vw] h-[80vw] max-w-[1100px] max-h-[1100px] rounded-full pointer-events-none animate-aurora-3"
                style={{
                    background:
                        'radial-gradient(circle, rgba(99,102,241,0.16) 0%, rgba(236,72,153,0.09) 38%, transparent 72%)',
                }}
            />
            <div
                className="absolute top-[35%] left-[40%] w-[55vw] h-[55vw] max-w-[750px] max-h-[750px] rounded-full pointer-events-none opacity-80 animate-aurora-2"
                style={{
                    background:
                        'radial-gradient(circle, rgba(16,185,129,0.08) 0%, rgba(0,243,255,0.04) 45%, transparent 72%)',
                }}
            />

            {/* 3D Canvas: Moving White Dots, Colorful Sparkles, Aurora Particle Wave & Orbital Accents */}
            <Canvas
                dpr={[1, 1.5]}
                gl={{ antialias: false, powerPreference: 'high-performance', alpha: true }}
                style={{ pointerEvents: 'none', background: 'transparent' }}
            >
                <PerspectiveCamera makeDefault position={[0, 0, 2.3]} fov={65} />

                <DeepStarField mouseRef={mouseRef} />
                <MovingWhiteDots />
                <ColorfulSparkles />
                <AuroraWave />
                <OrbitalAccents />
            </Canvas>

            {/* Subtle Edge Vignette for Text Legibility */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background:
                        'radial-gradient(circle at 50% 50%, transparent 45%, rgba(3,4,12,0.55) 100%)',
                }}
            />
        </div>
    )
}

export default Background3D

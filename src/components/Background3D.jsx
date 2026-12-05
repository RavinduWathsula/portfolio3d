import { useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { PerspectiveCamera } from '@react-three/drei'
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

let sharedCircleTexture = null

function getCircleTexture() {
    if (sharedCircleTexture) return sharedCircleTexture
    const size = 64
    const canvas = document.createElement('canvas')
    canvas.width = size
    canvas.height = size
    const ctx = canvas.getContext('2d')
    const center = size / 2
    const gradient = ctx.createRadialGradient(center, center, 0, center, center, center)
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1)')
    gradient.addColorStop(0.35, 'rgba(255, 255, 255, 0.95)')
    gradient.addColorStop(0.7, 'rgba(255, 255, 255, 0.35)')
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0)')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, size, size)
    const texture = new THREE.CanvasTexture(canvas)
    texture.needsUpdate = true
    sharedCircleTexture = texture
    return texture
}

const ACCENT_PALETTE = [
    new THREE.Color('#00f3ff'), // Electric Cyan
    new THREE.Color('#3b82f6'), // Cobalt Blue
    new THREE.Color('#bc13fe'), // Neon Purple
    new THREE.Color('#ec4899'), // Luminous Magenta
    new THREE.Color('#34d399'), // Emerald Accent
]

function DeepStarField({ mouseRef, dotTexture }) {
    const tiltRef = useRef()
    const spinRef = useRef()
    const count = 2800

    const positions = useMemo(() => {
        const rand = createRng(101)
        const arr = new Float32Array(count * 3)
        for (let i = 0; i < count; i++) {
            const u = rand()
            const v = rand()
            const theta = u * 2 * Math.PI
            const phi = Math.acos(2 * v - 1)
            const r = 1.6 + Math.cbrt(rand()) * 2.8
            arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
            arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
            arr[i * 3 + 2] = r * Math.cos(phi) - 1.2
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
            const targetX = (mouseRef.current.y || 0) * 0.09
            const targetY = (mouseRef.current.x || 0) * 0.09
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
                    <pointsMaterial
                        map={dotTexture}
                        transparent
                        color="#ffffff"
                        size={0.024}
                        sizeAttenuation={true}
                        depthWrite={false}
                        alphaTest={0.01}
                        opacity={0.55}
                    />
                </points>
            </group>
        </group>
    )
}

function MovingWhiteDots({ dotTexture }) {
    const geomRef = useRef()
    const groupRef = useRef()
    const count = 2200

    const { positions, speeds, drifts } = useMemo(() => {
        const rand = createRng(2026)
        const pos = new Float32Array(count * 3)
        const spd = new Float32Array(count)
        const drf = new Float32Array(count)

        for (let i = 0; i < count; i++) {
            pos[i * 3] = (rand() - 0.5) * 8.4
            pos[i * 3 + 1] = (rand() - 0.5) * 5.6
            pos[i * 3 + 2] = rand() * 6.3 - 5.5 // -5.5 to +0.8
            spd[i] = 0.28 + rand() * 0.52
            drf[i] = (rand() - 0.5) * 0.08
        }
        return { positions: pos, speeds: spd, drifts: drf }
    }, [])

    useFrame((_, delta) => {
        if (!geomRef.current) return
        const dt = Math.min(delta, 0.05)
        const attr = geomRef.current.attributes.position
        const arr = attr.array

        if (groupRef.current) {
            groupRef.current.rotation.z += dt * 0.018
        }

        for (let i = 0; i < count; i++) {
            const idx = i * 3
            arr[idx] += drifts[i] * dt
            arr[idx + 1] += drifts[i] * 0.5 * dt
            arr[idx + 2] += speeds[i] * dt

            if (arr[idx + 2] > 0.8) {
                arr[idx + 2] = -5.5
            }
            if (arr[idx] > 4.2) arr[idx] = -4.2
            if (arr[idx] < -4.2) arr[idx] = 4.2
            if (arr[idx + 1] > 2.8) arr[idx + 1] = -2.8
            if (arr[idx + 1] < -2.8) arr[idx + 1] = 2.8
        }
        attr.needsUpdate = true
    })

    return (
        <group ref={groupRef}>
            <points frustumCulled={false}>
                <bufferGeometry ref={geomRef}>
                    <bufferAttribute attach="attributes-position" args={[positions, 3]} />
                </bufferGeometry>
                <pointsMaterial
                    map={dotTexture}
                    transparent
                    color="#ffffff"
                    size={0.021}
                    sizeAttenuation={true}
                    depthWrite={false}
                    alphaTest={0.01}
                    opacity={0.68}
                />
            </points>
        </group>
    )
}

function ColorfulSparkles({ dotTexture }) {
    const geomRef = useRef()
    const count = 750

    const { positions, colors, speeds } = useMemo(() => {
        const rand = createRng(777)
        const pos = new Float32Array(count * 3)
        const col = new Float32Array(count * 3)
        const spd = new Float32Array(count)

        for (let i = 0; i < count; i++) {
            pos[i * 3] = (rand() - 0.5) * 6.8
            pos[i * 3 + 1] = (rand() - 0.5) * 4.6
            pos[i * 3 + 2] = rand() * 5.0 - 3.6

            const c = ACCENT_PALETTE[Math.floor(rand() * ACCENT_PALETTE.length)]
            col[i * 3] = c.r
            col[i * 3 + 1] = c.g
            col[i * 3 + 2] = c.b

            spd[i] = 0.16 + rand() * 0.28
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
            arr[idx + 2] += speeds[i] * dt
            if (arr[idx + 2] > 1.4) {
                arr[idx + 2] = -3.6
            }
        }
        attr.needsUpdate = true
    })

    return (
        <points frustumCulled={false}>
            <bufferGeometry ref={geomRef}>
                <bufferAttribute attach="attributes-position" args={[positions, 3]} />
                <bufferAttribute attach="attributes-color" args={[colors, 3]} />
            </bufferGeometry>
            <pointsMaterial
                map={dotTexture}
                transparent
                vertexColors
                size={0.023}
                sizeAttenuation={true}
                depthWrite={false}
                alphaTest={0.01}
                opacity={0.56}
            />
        </points>
    )
}

function AuroraWave({ dotTexture }) {
    const geomRef = useRef()
    const groupRef = useRef()
    const { scrollYProgress } = useScroll()
    const waveTilt = useTransform(scrollYProgress, [0, 1], [-0.42, -0.22])

    const cols = 60
    const rows = 22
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
        const t = state.clock.elapsedTime * 0.7
        const attr = geomRef.current.attributes.position
        const arr = attr.array

        let ptr = 0
        for (let ix = 0; ix < cols; ix++) {
            const x = arr[ptr * 3]
            for (let iz = 0; iz < rows; iz++) {
                const z = arr[ptr * 3 + 2]
                arr[ptr * 3 + 1] =
                    Math.sin(x * 0.9 + t) * 0.14 +
                    Math.cos(z * 1.3 + t * 0.8) * 0.1
                ptr++
            }
        }
        attr.needsUpdate = true
        groupRef.current.rotation.x = waveTilt.get()
    })

    return (
        <group ref={groupRef} position={[0, -0.92, -1.45]} rotation={[-0.42, 0.08, 0]}>
            <points frustumCulled={false}>
                <bufferGeometry ref={geomRef}>
                    <bufferAttribute attach="attributes-position" args={[positions, 3]} />
                    <bufferAttribute attach="attributes-color" args={[colors, 3]} />
                </bufferGeometry>
                <pointsMaterial
                    map={dotTexture}
                    transparent
                    vertexColors
                    size={0.02}
                    sizeAttenuation={true}
                    depthWrite={false}
                    alphaTest={0.01}
                    opacity={0.34}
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
        <group position={[0, 0.1, -2.6]}>
            <mesh ref={outerRef} rotation={[1.1, 0.3, 0]}>
                <torusGeometry args={[2.1, 0.003, 8, 120]} />
                <meshBasicMaterial color="#00f3ff" transparent opacity={0.11} />
            </mesh>
            <mesh ref={innerRef} rotation={[0.7, -0.5, 0.4]}>
                <torusGeometry args={[1.55, 0.0028, 8, 100]} />
                <meshBasicMaterial color="#bc13fe" transparent opacity={0.11} />
            </mesh>
        </group>
    )
}

function Scene({ mouseRef }) {
    const dotTexture = useMemo(() => getCircleTexture(), [])

    return (
        <>
            <PerspectiveCamera makeDefault position={[0, 0, 2.5]} fov={65} />
            <DeepStarField mouseRef={mouseRef} dotTexture={dotTexture} />
            <MovingWhiteDots dotTexture={dotTexture} />
            <ColorfulSparkles dotTexture={dotTexture} />
            <AuroraWave dotTexture={dotTexture} />
            <OrbitalAccents />
        </>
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
        <div className="fixed inset-0 z-0 bg-[#020309] overflow-hidden pointer-events-none">
            {/* Subtle Multi-Color Aurora Ambient Glow */}
            <div
                className="absolute -top-[25%] -left-[15%] w-[70vw] h-[70vw] max-w-[950px] max-h-[950px] rounded-full pointer-events-none animate-aurora-1"
                style={{
                    background:
                        'radial-gradient(circle, rgba(0,243,255,0.12) 0%, rgba(56,189,248,0.05) 38%, transparent 70%)',
                }}
            />
            <div
                className="absolute -top-[10%] -right-[15%] w-[65vw] h-[65vw] max-w-[900px] max-h-[900px] rounded-full pointer-events-none animate-aurora-2"
                style={{
                    background:
                        'radial-gradient(circle, rgba(188,19,254,0.13) 0%, rgba(139,92,246,0.05) 40%, transparent 70%)',
                }}
            />
            <div
                className="absolute -bottom-[25%] left-[15%] w-[75vw] h-[75vw] max-w-[1000px] max-h-[1000px] rounded-full pointer-events-none animate-aurora-3"
                style={{
                    background:
                        'radial-gradient(circle, rgba(99,102,241,0.11) 0%, rgba(236,72,153,0.06) 38%, transparent 72%)',
                }}
            />

            {/* Full-Viewport 3D Canvas */}
            <div className="absolute inset-0 w-full h-full">
                <Canvas
                    dpr={[1, 1.5]}
                    gl={{ antialias: false, powerPreference: 'high-performance', alpha: true }}
                    style={{ width: '100%', height: '100%', pointerEvents: 'none', background: 'transparent' }}
                >
                    <Scene mouseRef={mouseRef} />
                </Canvas>
            </div>
        </div>
    )
}

export default Background3D

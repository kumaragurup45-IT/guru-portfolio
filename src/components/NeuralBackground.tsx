import React, { Component, ErrorInfo, ReactNode, Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { BokehPass } from 'three/examples/jsm/postprocessing/BokehPass.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

type NetworkData = {
  pointPositions: Float32Array;
  pointSizes: Float32Array;
  pointSeeds: Float32Array;
  pointTones: Float32Array;
  linePositions: Float32Array;
  lineSeeds: Float32Array;
  lineTones: Float32Array;
  lineIntensity: Float32Array;
  lineProgress: Float32Array;
  segmentCount: number;
  trailStartPositions: Float32Array;
  trailEndPositions: Float32Array;
  trailStartSeeds: Float32Array;
  trailEndSeeds: Float32Array;
  trailTones: Float32Array;
  trailIntensity: Float32Array;
  trailOffsets: Float32Array;
  trailSizes: Float32Array;
  trailCount: number;
};

const particleMotionChunk = `
uniform float uTime;
uniform vec2 uPointer;
varying float vDepth;

float hash(float n) {
  return fract(sin(n) * 43758.5453123);
}

float noise(vec3 x) {
  vec3 p = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);

  float n = p.x + p.y * 57.0 + 113.0 * p.z;

  return mix(
    mix(
      mix(hash(n + 0.0), hash(n + 1.0), f.x),
      mix(hash(n + 57.0), hash(n + 58.0), f.x),
      f.y
    ),
    mix(
      mix(hash(n + 113.0), hash(n + 114.0), f.x),
      mix(hash(n + 170.0), hash(n + 171.0), f.x),
      f.y
    ),
    f.z
  );
}

float fbm(vec3 p) {
  float value = 0.0;
  float amplitude = 0.5;

  for (int i = 0; i < 4; i++) {
    value += amplitude * noise(p);
    p = p * 2.02 + vec3(1.7, 9.2, 3.4);
    amplitude *= 0.5;
  }

  return value;
}

vec3 displacePoint(vec3 basePosition, float seed) {
  vec3 samplePoint = basePosition * 0.72 + vec3(seed * 4.0, seed * 7.0, uTime * 0.08);
  float nx = fbm(samplePoint + vec3(uTime * 0.07, 0.0, 0.0));
  float ny = fbm(samplePoint.yzx + vec3(0.0, uTime * 0.06, 1.3));
  float nz = fbm(samplePoint.zxy + vec3(2.1, 0.0, uTime * 0.05));
  float curlA = fbm(samplePoint * 1.42 + vec3(0.0, uTime * 0.11, seed));
  float curlB = fbm(samplePoint.zxy * 1.37 + vec3(seed, 0.0, uTime * 0.1));

  vec3 noiseOffset = vec3(nx - 0.5, ny - 0.5, nz - 0.5);
  vec3 curlOffset = vec3(curlA - curlB, nx - nz, ny - curlA) * 0.22;
  vec3 orbit = vec3(
    sin(uTime * 0.33 + seed * 8.0 + basePosition.y * 1.3),
    cos(uTime * 0.27 + seed * 6.0 + basePosition.x * 1.1),
    sin(uTime * 0.21 + seed * 7.0 + basePosition.z * 1.5)
  ) * 0.1;

  vec2 pointerDelta = uPointer - basePosition.xy;
  float pointerDistance = length(pointerDelta);
  float pointerInfluence = smoothstep(2.7, 0.0, pointerDistance);
  vec3 pointerOffset = vec3(pointerDelta * pointerInfluence * 0.14, pointerInfluence * 0.22);

  return basePosition + noiseOffset * vec3(0.78, 0.54, 0.98) + curlOffset + orbit + pointerOffset;
}
`;

const particleVertexShader = `
precision highp float;

attribute float aSize;
attribute float aSeed;
attribute float aTone;

varying vec3 vColor;
varying float vGlow;
${particleMotionChunk}

void main() {
  vec3 displaced = displacePoint(position, aSeed);
  vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
  float depth = max(0.001, -mvPosition.z);
  float nearMix = smoothstep(8.6, 2.2, depth);

  vec3 cyan = vec3(0.02, 1.0, 0.78);
  vec3 blue = vec3(0.28, 0.5, 1.0);
  vec3 violet = vec3(0.76, 0.49, 1.0);

  vDepth = depth;
  vGlow = mix(0.45, 1.0, nearMix);
  vColor = mix(blue, cyan, aTone);
  vColor = mix(vColor, violet, (1.0 - nearMix) * 0.24 + aTone * 0.12);

  gl_PointSize = max(2.2, aSize * (280.0 / depth));
  gl_Position = projectionMatrix * mvPosition;
}
`;

const particleFragmentShader = `
precision highp float;

varying vec3 vColor;
varying float vGlow;
varying float vDepth;

void main() {
  vec2 uv = gl_PointCoord - 0.5;
  float dist = length(uv);
  float ring = smoothstep(0.52, 0.06, dist);
  float core = smoothstep(0.18, 0.0, dist);
  float halo = smoothstep(0.62, 0.18, dist);
  float depthFade = smoothstep(11.0, 2.4, vDepth);

  vec3 fogTint = mix(vec3(0.03, 0.08, 0.16), vec3(0.008, 0.015, 0.04), smoothstep(2.0, 10.0, vDepth));
  vec3 color = vColor * (core * 2.2 + halo * 0.9 * vGlow);
  color = mix(color, fogTint, smoothstep(5.5, 10.5, vDepth) * 0.32);

  float alpha = ring * depthFade * (0.55 + core * 0.45);
  if (alpha < 0.01) discard;

  gl_FragColor = vec4(color, alpha);
}
`;

const lineVertexShader = `
precision highp float;

attribute float aSeed;
attribute float aTone;
attribute float aIntensity;
attribute float aProgress;

varying vec3 vColor;
varying float vIntensity;
varying float vProgress;
${particleMotionChunk}

void main() {
  vec3 displaced = displacePoint(position, aSeed);
  vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
  float depth = max(0.001, -mvPosition.z);

  vec3 cyan = vec3(0.02, 1.0, 0.78);
  vec3 blue = vec3(0.3, 0.5, 1.0);
  vec3 violet = vec3(0.73, 0.5, 1.0);

  vDepth = depth;
  vProgress = aProgress;
  vIntensity = aIntensity;
  vColor = mix(blue, cyan, aTone);
  vColor = mix(vColor, violet, (1.0 - aIntensity) * 0.18 + aTone * 0.08);

  gl_Position = projectionMatrix * mvPosition;
}
`;

const lineFragmentShader = `
precision highp float;

uniform float uTime;

varying vec3 vColor;
varying float vDepth;
varying float vIntensity;
varying float vProgress;

void main() {
  float pulse = 0.55 + 0.45 * sin(uTime * 1.35 - vProgress * 6.28318 + vIntensity * 3.0);
  float centerFade = max(0.0, 1.0 - abs(vProgress - 0.5) * 1.55);
  float depthFade = smoothstep(10.5, 2.4, vDepth);
  float alpha = centerFade * vIntensity * (0.26 + pulse * 0.24) * depthFade;

  vec3 fogTint = mix(vec3(0.025, 0.07, 0.15), vec3(0.01, 0.015, 0.04), smoothstep(2.0, 10.0, vDepth));
  vec3 color = mix(vColor, vec3(0.72, 0.97, 1.0), pulse * 0.28) * (0.66 + pulse * 0.4);
  color = mix(color, fogTint, smoothstep(5.0, 10.0, vDepth) * 0.38);

  if (alpha < 0.01) discard;
  gl_FragColor = vec4(color, alpha);
}
`;

const trailVertexShader = `
precision highp float;

attribute vec3 aEndPosition;
attribute float aStartSeed;
attribute float aEndSeed;
attribute float aTone;
attribute float aIntensity;
attribute float aOffset;
attribute float aSize;

varying vec3 vColor;
varying float vSpark;
varying float vProgress;
${particleMotionChunk}

void main() {
  float speed = 0.048 + aIntensity * 0.035;
  float progress = fract(uTime * speed + aOffset);
  float fadeIn = smoothstep(0.0, 0.16, progress);
  float fadeOut = 1.0 - smoothstep(0.78, 1.0, progress);
  float spark = fadeIn * fadeOut;

  vec3 startPoint = displacePoint(position, aStartSeed);
  vec3 endPoint = displacePoint(aEndPosition, aEndSeed);
  vec3 alongPath = mix(startPoint, endPoint, progress);
  vec3 bend = vec3(
    sin(uTime * 0.7 + aOffset * 18.0),
    cos(uTime * 0.57 + aOffset * 15.0),
    sin(uTime * 0.43 + aOffset * 11.0)
  ) * 0.045 * spark;

  vec4 mvPosition = modelViewMatrix * vec4(alongPath + bend, 1.0);
  float depth = max(0.001, -mvPosition.z);

  vec3 cyan = vec3(0.02, 1.0, 0.78);
  vec3 blue = vec3(0.24, 0.48, 1.0);
  vec3 whiteHot = vec3(0.78, 1.0, 0.95);

  vDepth = depth;
  vSpark = spark * aIntensity;
  vProgress = progress;
  vColor = mix(blue, cyan, aTone);
  vColor = mix(vColor, whiteHot, spark * 0.36);

  gl_PointSize = max(1.4, aSize * spark * (250.0 / depth));
  gl_Position = projectionMatrix * mvPosition;
}
`;

const trailFragmentShader = `
precision highp float;

varying vec3 vColor;
varying float vDepth;
varying float vSpark;
varying float vProgress;

void main() {
  vec2 uv = gl_PointCoord - 0.5;
  float dist = length(uv);
  float core = smoothstep(0.18, 0.0, dist);
  float halo = smoothstep(0.58, 0.09, dist);
  float tailPulse = 0.72 + 0.28 * sin(vProgress * 18.8495);
  float depthFade = smoothstep(11.5, 2.2, vDepth);

  vec3 fogTint = mix(vec3(0.02, 0.07, 0.13), vec3(0.004, 0.01, 0.03), smoothstep(2.0, 10.5, vDepth));
  vec3 color = vColor * (halo * 1.25 + core * 2.7) * tailPulse;
  color = mix(color, fogTint, smoothstep(6.0, 11.0, vDepth) * 0.26);

  float alpha = halo * vSpark * depthFade;
  if (alpha < 0.01) discard;

  gl_FragColor = vec4(color, alpha);
}
`;

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(_: Error): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Neural background error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }

    return this.props.children;
  }
}

const buildNetworkData = (nodeCount: number): NetworkData => {
  const nodes = Array.from({ length: nodeCount }, (_, index) => {
    const depth = Math.pow(Math.random(), 0.8);
    const z = THREE.MathUtils.lerp(-4.6, 3.2, depth);
    const xSpread = THREE.MathUtils.lerp(4.8, 2.3, depth);
    const ySpread = THREE.MathUtils.lerp(3.2, 1.5, depth);

    return {
      index,
      position: new THREE.Vector3(
        (Math.random() - 0.5) * xSpread * 2,
        (Math.random() - 0.5) * ySpread * 2,
        z,
      ),
      seed: Math.random(),
      tone: Math.random(),
      size: THREE.MathUtils.lerp(18, 52, depth),
    };
  });

  const pointPositions = new Float32Array(nodeCount * 3);
  const pointSizes = new Float32Array(nodeCount);
  const pointSeeds = new Float32Array(nodeCount);
  const pointTones = new Float32Array(nodeCount);

  nodes.forEach((node, index) => {
    pointPositions[index * 3] = node.position.x;
    pointPositions[index * 3 + 1] = node.position.y;
    pointPositions[index * 3 + 2] = node.position.z;
    pointSizes[index] = node.size;
    pointSeeds[index] = node.seed;
    pointTones[index] = node.tone;
  });

  const maxDistance = 3.25;
  const maxConnections = nodeCount * 4;
  const connectionSet = new Set<string>();
  const connections: Array<{ a: number; b: number; intensity: number; tone: number }> = [];

  for (let i = 0; i < nodeCount; i += 1) {
    const ranked = nodes
      .filter(node => node.index !== i)
      .map(node => ({
        index: node.index,
        distance: node.position.distanceTo(nodes[i].position),
      }))
      .filter(item => item.distance < maxDistance)
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 4);

    for (const candidate of ranked) {
      if (connections.length >= maxConnections) break;
      const key = i < candidate.index ? `${i}-${candidate.index}` : `${candidate.index}-${i}`;
      if (connectionSet.has(key)) continue;

      connectionSet.add(key);
      connections.push({
        a: i,
        b: candidate.index,
        intensity: THREE.MathUtils.clamp(THREE.MathUtils.mapLinear(candidate.distance, 0.65, maxDistance, 1.0, 0.22), 0.18, 1.0),
        tone: (nodes[i].tone + nodes[candidate.index].tone) * 0.5,
      });
    }
  }

  const segmentCount = connections.length;
  const linePositions = new Float32Array(segmentCount * 2 * 3);
  const lineSeeds = new Float32Array(segmentCount * 2);
  const lineTones = new Float32Array(segmentCount * 2);
  const lineIntensity = new Float32Array(segmentCount * 2);
  const lineProgress = new Float32Array(segmentCount * 2);

  connections.forEach((connection, index) => {
    const a = nodes[connection.a];
    const b = nodes[connection.b];
    const offset = index * 6;
    const attrOffset = index * 2;

    linePositions[offset] = a.position.x;
    linePositions[offset + 1] = a.position.y;
    linePositions[offset + 2] = a.position.z;
    linePositions[offset + 3] = b.position.x;
    linePositions[offset + 4] = b.position.y;
    linePositions[offset + 5] = b.position.z;

    lineSeeds[attrOffset] = a.seed;
    lineSeeds[attrOffset + 1] = b.seed;
    lineTones[attrOffset] = connection.tone;
    lineTones[attrOffset + 1] = connection.tone;
    lineIntensity[attrOffset] = connection.intensity;
    lineIntensity[attrOffset + 1] = connection.intensity;
    lineProgress[attrOffset] = 0;
    lineProgress[attrOffset + 1] = 1;
  });

  const packetsPerConnection = nodeCount < 90 ? 2 : 3;
  const trailCount = connections.length * packetsPerConnection;
  const trailStartPositions = new Float32Array(trailCount * 3);
  const trailEndPositions = new Float32Array(trailCount * 3);
  const trailStartSeeds = new Float32Array(trailCount);
  const trailEndSeeds = new Float32Array(trailCount);
  const trailTones = new Float32Array(trailCount);
  const trailIntensity = new Float32Array(trailCount);
  const trailOffsets = new Float32Array(trailCount);
  const trailSizes = new Float32Array(trailCount);

  for (let index = 0; index < trailCount; index += 1) {
    const connection = connections[index % connections.length];
    const reverse = index % 2 === 1;
    const start = nodes[reverse ? connection.b : connection.a];
    const end = nodes[reverse ? connection.a : connection.b];
    const positionOffset = index * 3;

    trailStartPositions[positionOffset] = start.position.x;
    trailStartPositions[positionOffset + 1] = start.position.y;
    trailStartPositions[positionOffset + 2] = start.position.z;
    trailEndPositions[positionOffset] = end.position.x;
    trailEndPositions[positionOffset + 1] = end.position.y;
    trailEndPositions[positionOffset + 2] = end.position.z;
    trailStartSeeds[index] = start.seed;
    trailEndSeeds[index] = end.seed;
    trailTones[index] = connection.tone;
    trailIntensity[index] = connection.intensity;
    trailOffsets[index] = (index * 0.61803398875 + connection.tone * 0.37) % 1;
    trailSizes[index] = THREE.MathUtils.lerp(16, 42, connection.intensity);
  }

  return {
    pointPositions,
    pointSizes,
    pointSeeds,
    pointTones,
    linePositions,
    lineSeeds,
    lineTones,
    lineIntensity,
    lineProgress,
    segmentCount,
    trailStartPositions,
    trailEndPositions,
    trailStartSeeds,
    trailEndSeeds,
    trailTones,
    trailIntensity,
    trailOffsets,
    trailSizes,
    trailCount,
  };
};

const CameraRig = () => {
  const { camera, mouse } = useThree();

  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();
    const targetX = mouse.x * 0.42 + Math.sin(elapsed * 0.12) * 0.12;
    const targetY = mouse.y * 0.22 + Math.cos(elapsed * 0.1) * 0.08;
    const targetZ = 6.7 + Math.sin(elapsed * 0.08) * 0.06;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.035);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.035);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.025);
    camera.lookAt(0, 0, 0);
  });

  return null;
};

const SceneEffects = () => {
  const { camera, gl, scene, size } = useThree();

  const { composer, bloomPass } = useMemo(() => {
    const effectComposer = new EffectComposer(gl);
    const renderPass = new RenderPass(scene, camera);
    const bloom = new UnrealBloomPass(
      new THREE.Vector2(size.width, size.height),
      size.width < 768 ? 0.55 : 0.75,
      0.9,
      0.35,
    );
    const bokeh = new BokehPass(scene, camera, {
      focus: 6.4,
      aperture: size.width < 768 ? 0.00001 : 0.00002,
      maxblur: size.width < 768 ? 0.0015 : 0.0022,
    });

    effectComposer.addPass(renderPass);
    effectComposer.addPass(bloom);
    effectComposer.addPass(bokeh);

    return { composer: effectComposer, bloomPass: bloom };
  }, [camera, gl, scene, size.height, size.width]);

  useEffect(() => {
    composer.setSize(size.width, size.height);
    bloomPass.setSize(size.width, size.height);

    return () => {
      composer.dispose();
    };
  }, [bloomPass, composer, size.height, size.width]);

  useFrame(() => {
    composer.render();
  }, 1);

  return null;
};

const NeuralField = () => {
  const groupRef = useRef<THREE.Group>(null);
  const particleMaterialRef = useRef<THREE.ShaderMaterial>(null);
  const lineMaterialRef = useRef<THREE.ShaderMaterial>(null);
  const trailMaterialRef = useRef<THREE.ShaderMaterial>(null);
  const { mouse, size, viewport } = useThree();

  const nodeCount = size.width < 768 ? 72 : 118;
  const networkData = useMemo(() => buildNetworkData(nodeCount), [nodeCount]);

  const particleUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2() },
    }),
    [],
  );

  const lineUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2() },
    }),
    [],
  );

  const trailUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2() },
    }),
    [],
  );

  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();
    const pointerX = mouse.x * viewport.width * 0.32;
    const pointerY = mouse.y * viewport.height * 0.22;

    particleUniforms.uTime.value = elapsed;
    lineUniforms.uTime.value = elapsed;
    trailUniforms.uTime.value = elapsed;
    particleUniforms.uPointer.value.lerp(new THREE.Vector2(pointerX, pointerY), 0.09);
    lineUniforms.uPointer.value.copy(particleUniforms.uPointer.value);
    trailUniforms.uPointer.value.copy(particleUniforms.uPointer.value);

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, mouse.x * 0.16, 0.03);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -mouse.y * 0.11, 0.03);
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, mouse.x * 0.16, 0.025);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, mouse.y * 0.08, 0.025);
    }

    if (particleMaterialRef.current) {
      particleMaterialRef.current.uniforms.uTime.value = elapsed;
    }

    if (lineMaterialRef.current) {
      lineMaterialRef.current.uniforms.uTime.value = elapsed;
    }

    if (trailMaterialRef.current) {
      trailMaterialRef.current.uniforms.uTime.value = elapsed;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, -0.75]} scale={1.05}>
      <points frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" array={networkData.pointPositions} count={nodeCount} itemSize={3} />
          <bufferAttribute attach="attributes-aSize" array={networkData.pointSizes} count={nodeCount} itemSize={1} />
          <bufferAttribute attach="attributes-aSeed" array={networkData.pointSeeds} count={nodeCount} itemSize={1} />
          <bufferAttribute attach="attributes-aTone" array={networkData.pointTones} count={nodeCount} itemSize={1} />
        </bufferGeometry>
        <shaderMaterial
          ref={particleMaterialRef}
          uniforms={particleUniforms}
          vertexShader={particleVertexShader}
          fragmentShader={particleFragmentShader}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </points>

      <lineSegments frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            array={networkData.linePositions}
            count={networkData.segmentCount * 2}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-aSeed"
            array={networkData.lineSeeds}
            count={networkData.segmentCount * 2}
            itemSize={1}
          />
          <bufferAttribute
            attach="attributes-aTone"
            array={networkData.lineTones}
            count={networkData.segmentCount * 2}
            itemSize={1}
          />
          <bufferAttribute
            attach="attributes-aIntensity"
            array={networkData.lineIntensity}
            count={networkData.segmentCount * 2}
            itemSize={1}
          />
          <bufferAttribute
            attach="attributes-aProgress"
            array={networkData.lineProgress}
            count={networkData.segmentCount * 2}
            itemSize={1}
          />
        </bufferGeometry>
        <shaderMaterial
          ref={lineMaterialRef}
          uniforms={lineUniforms}
          vertexShader={lineVertexShader}
          fragmentShader={lineFragmentShader}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </lineSegments>

      <points frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            array={networkData.trailStartPositions}
            count={networkData.trailCount}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-aEndPosition"
            array={networkData.trailEndPositions}
            count={networkData.trailCount}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-aStartSeed"
            array={networkData.trailStartSeeds}
            count={networkData.trailCount}
            itemSize={1}
          />
          <bufferAttribute
            attach="attributes-aEndSeed"
            array={networkData.trailEndSeeds}
            count={networkData.trailCount}
            itemSize={1}
          />
          <bufferAttribute
            attach="attributes-aTone"
            array={networkData.trailTones}
            count={networkData.trailCount}
            itemSize={1}
          />
          <bufferAttribute
            attach="attributes-aIntensity"
            array={networkData.trailIntensity}
            count={networkData.trailCount}
            itemSize={1}
          />
          <bufferAttribute
            attach="attributes-aOffset"
            array={networkData.trailOffsets}
            count={networkData.trailCount}
            itemSize={1}
          />
          <bufferAttribute
            attach="attributes-aSize"
            array={networkData.trailSizes}
            count={networkData.trailCount}
            itemSize={1}
          />
        </bufferGeometry>
        <shaderMaterial
          ref={trailMaterialRef}
          uniforms={trailUniforms}
          vertexShader={trailVertexShader}
          fragmentShader={trailFragmentShader}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </points>
    </group>
  );
};

export const NeuralBackground = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#071225_0%,#030712_52%,#02040b_100%)]" />

      <ErrorBoundary fallback={<div className="absolute inset-0 bg-bg-dark" />}>
        <Canvas
          dpr={[1, 1.35]}
          camera={{ position: [0, 0, 6.7], fov: 52 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          onCreated={({ gl }) => {
            gl.toneMapping = THREE.ACESFilmicToneMapping;
            gl.toneMappingExposure = 1.1;
            gl.setClearColor('#02040b', 1);
          }}
        >
          <fogExp2 attach="fog" args={['#02040b', 0.11]} />
          <ambientLight intensity={0.15} color="#7dd3fc" />
          <pointLight position={[2.5, 2.2, 4]} intensity={18} color="#00ffc8" distance={12} />
          <pointLight position={[-3, -1.2, 2]} intensity={12} color="#6d7cff" distance={10} />
          <pointLight position={[0, 3, -2]} intensity={6} color="#c084fc" distance={8} />
          <Suspense fallback={null}>
            <NeuralField />
            <CameraRig />
            <SceneEffects />
          </Suspense>
        </Canvas>
      </ErrorBoundary>

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(0,255,200,0.09),transparent_28%),radial-gradient(circle_at_76%_18%,rgba(109,124,255,0.14),transparent_24%),radial-gradient(circle_at_50%_74%,rgba(192,132,252,0.08),transparent_24%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,4,11,0.08)_0%,rgba(2,4,11,0.32)_38%,rgba(2,4,11,0.82)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(2,4,11,0.24)_68%,rgba(2,4,11,0.72)_100%)]" />
    </div>
  );
};

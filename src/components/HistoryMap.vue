<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { feature } from 'topojson-client'
import countries from 'world-atlas/countries-110m.json'
import type { Idiom } from '../types/idiom'
import sceneAtlas from '../assets/idiom-scenes-3d.png'
import { CATALOG_TOTAL } from '../composables/useIdiomCatalog'

const props = defineProps<{ idioms: Idiom[]; selectedId?: string; total: number }>()
const emit = defineEmits<{ select: [idiom: Idiom]; open: [idiom: Idiom] }>()
const host = ref<HTMLDivElement | null>(null)
const canvas = ref<HTMLCanvasElement | null>(null)
const visibleIdioms = computed(() => props.idioms.slice(0, 56))
const coordinateLabel = computed(() => props.idioms.some((item) => item.dynasty === 'unknown') ? `${props.total} 条待考散点` : `${props.total} 条已考证坐标`)
const CHINA_ROTATION = { x: .42, y: Math.PI - .28 }

let renderer: THREE.WebGLRenderer | undefined
let scene: THREE.Scene | undefined
let camera: THREE.PerspectiveCamera | undefined
let controls: OrbitControls | undefined
let rayGroup: THREE.Group | undefined
let earthGroup: THREE.Group | undefined
let frame = 0
let observer: ResizeObserver | undefined
let particles: Array<{ mesh: THREE.Mesh; from: THREE.Vector3; to: THREE.Vector3; phase: number }> = []
let focusFrames = 0
const focusDistance = 6.55

function atlasStyle(index: number) {
  const col = index % 4
  const row = Math.floor(index / 4)
  return { backgroundImage: `url(${sceneAtlas})`, backgroundSize: '400% 200%', backgroundPosition: `${col * 33.333}% ${row * 100}%` }
}

function pauseRotation() {
  if (controls) controls.autoRotate = false
}

function geoPoint(idiom: Idiom, radius = 2.03) {
  const lon = idiom.geo?.lng ?? 73 + idiom.coordinates.x * .62
  const lat = idiom.geo?.lat ?? 54 - idiom.coordinates.y * .36
  const phi = (90 - lat) * Math.PI / 180
  const theta = (lon + 180) * Math.PI / 180
  return new THREE.Vector3(-radius * Math.sin(phi) * Math.cos(theta), radius * Math.cos(phi), radius * Math.sin(phi) * Math.sin(theta))
}

function makeEarthTexture() {
  const surface = document.createElement('canvas')
  surface.width = 2048; surface.height = 1024
  const ctx = surface.getContext('2d')!
  const ocean = ctx.createLinearGradient(0, 0, 0, 1024)
  ocean.addColorStop(0, '#193742'); ocean.addColorStop(.5, '#0c2731'); ocean.addColorStop(1, '#06151f')
  ctx.fillStyle = ocean; ctx.fillRect(0, 0, 2048, 1024)
  const world = feature(countries as never, (countries as any).objects.countries) as any

  const draw = (onlyChina = false) => {
    ctx.beginPath()
    world.features.forEach((country: any) => {
      const china = ['156', '158'].includes(String(country.id))
      if (onlyChina && !china) return
      const polygons = country.geometry.type === 'Polygon' ? [country.geometry.coordinates] : country.geometry.type === 'MultiPolygon' ? country.geometry.coordinates : []
      polygons.forEach((polygon: any[]) => polygon.forEach((ring: number[][]) => ring.forEach(([lon, lat]: number[], index: number) => {
        const x = (lon + 180) / 360 * 2048, y = (90 - lat) / 180 * 1024
        index ? ctx.lineTo(x, y) : ctx.moveTo(x, y)
      })))
    })
    ctx.fillStyle = onlyChina ? '#c39b4a' : '#49685f'; ctx.fill()
    ctx.strokeStyle = onlyChina ? '#f4d68a' : 'rgba(186,210,193,.55)'; ctx.lineWidth = onlyChina ? 3 : .8; ctx.stroke()
  }
  draw(false)
  const islandGroups: Array<{ points: Array<[number, number]>; radius: number }> = [
    { points:[[116.72,20.70]], radius:3.2 },
    { points:[[112.25,16.83],[112.73,16.66],[111.62,16.45]], radius:2.8 },
    { points:[[114.40,15.80]], radius:2.6 },
    { points:[[112.92,11.45],[114.37,10.22],[115.82,9.75],[116.67,8.88],[113.85,8.64],[112.20,9.92]], radius:2.5 },
  ]
  ctx.fillStyle = '#49685f'; ctx.strokeStyle = 'rgba(186,210,193,.55)'; ctx.lineWidth = 1
  islandGroups.forEach((group) => group.points.forEach(([lon,lat]) => {
    const x = (lon + 180) / 360 * 2048, y = (90 - lat) / 180 * 1024
    ctx.beginPath(); ctx.arc(x,y,group.radius,0,Math.PI*2); ctx.fill(); ctx.stroke()
  }))
  ctx.strokeStyle = 'rgba(168,204,194,.13)'; ctx.lineWidth = 1
  for (let x = 0; x <= 2048; x += 128) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 1024); ctx.stroke() }
  for (let y = 0; y <= 1024; y += 128) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(2048, y); ctx.stroke() }
  const texture = new THREE.CanvasTexture(surface)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

function buildRays() {
  if (!earthGroup) return
  if (rayGroup) earthGroup.remove(rayGroup)
  rayGroup = new THREE.Group(); particles = []
  const glow = new THREE.TextureLoader().load(makeGlowDataUrl())
  visibleIdioms.value.forEach((idiom, index) => {
    const start = geoPoint(idiom)
    const normal = start.clone().normalize()
    const tangentA = new THREE.Vector3().crossVectors(normal, new THREE.Vector3(0, 1, 0)).normalize()
    const tangentB = new THREE.Vector3().crossVectors(normal, tangentA).normalize()
    const angle = index * 2.399963
    const spread = .62 + (index % 5) * .26
    const fan = tangentA.multiplyScalar(Math.cos(angle) * spread).add(tangentB.multiplyScalar(Math.sin(angle) * spread))
    const end = normal.multiplyScalar(4.18 + (index % 4) * .2).add(fan)
    const curve = new THREE.QuadraticBezierCurve3(start, start.clone().lerp(end, .5).add(fan.clone().multiplyScalar(.22)), end)
    const geometry = new THREE.BufferGeometry().setFromPoints(curve.getPoints(18))
    const material = new THREE.LineBasicMaterial({ color: idiom.id === props.selectedId ? 0xffd36b : 0x80d8c8, transparent: true, opacity: idiom.id === props.selectedId ? .95 : .42, blending: THREE.AdditiveBlending })
    rayGroup!.add(new THREE.Line(geometry, material))
    const dot = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: idiom.sceneIndex !== undefined ? 0xffc65d : 0x9de8db, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }))
    dot.position.copy(start); dot.scale.setScalar(idiom.id === props.selectedId ? .2 : .11); rayGroup!.add(dot)
    for (let p = 0; p < 3; p++) {
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(.018, 6, 6), new THREE.MeshBasicMaterial({ color: p === 0 ? 0xffd477 : 0x9de9df, transparent: true, opacity: .75, blending: THREE.AdditiveBlending }))
      rayGroup!.add(mesh); particles.push({ mesh, from: start, to: end, phase: (p / 3 + index * .071) % 1 })
    }
  })
  earthGroup.add(rayGroup)
}

function makeGlowDataUrl() {
  const c = document.createElement('canvas'); c.width = c.height = 64
  const x = c.getContext('2d')!; const g = x.createRadialGradient(32,32,0,32,32,32)
  g.addColorStop(0,'#fff'); g.addColorStop(.18,'rgba(255,222,141,.9)'); g.addColorStop(1,'rgba(255,255,255,0)')
  x.fillStyle = g; x.fillRect(0,0,64,64); return c.toDataURL()
}

function resize() {
  if (!host.value || !renderer || !camera) return
  const { width, height } = host.value.getBoundingClientRect()
  renderer.setSize(width, height, false); camera.aspect = width / height; camera.updateProjectionMatrix()
}

function updateLabels() {
  if (!host.value || !camera || !rayGroup) return
  const rect = host.value.getBoundingClientRect()
  visibleIdioms.value.forEach((idiom, index) => {
    const el = host.value!.querySelector<HTMLElement>(`[data-ray-index="${index}"]`)
    if (!el) return
    const line = rayGroup!.children[index * 5] as THREE.Line
    const positions = line.geometry.attributes.position
    const labelPointIndex = Math.floor((positions.count - 1) * .66)
    const point = new THREE.Vector3(positions.getX(labelPointIndex), positions.getY(labelPointIndex), positions.getZ(labelPointIndex))
    rayGroup!.localToWorld(point); const projected = point.clone().project(camera!)
    const visible = projected.z < 1
    const showLabel = visible && (index < 12 || idiom.sceneIndex !== undefined || idiom.id === props.selectedId)
    el.style.left = `${(projected.x * .5 + .5) * rect.width}px`; el.style.top = `${(-projected.y * .5 + .5) * rect.height}px`
    el.style.opacity = showLabel ? (idiom.id === props.selectedId ? '1' : '.78') : '0'; el.style.pointerEvents = showLabel ? 'auto' : 'none'
  })
}

function animate(time = 0) {
  frame = requestAnimationFrame(animate)
  if (camera && focusFrames > 0) {
    camera.position.setLength(THREE.MathUtils.lerp(camera.position.length(), focusDistance, .075))
    focusFrames--
  }
  particles.forEach((particle, index) => {
    const t = (time * .00018 + particle.phase) % 1
    particle.mesh.position.lerpVectors(particle.from, particle.to, t)
    ;(particle.mesh.material as THREE.MeshBasicMaterial).opacity = Math.sin(t * Math.PI) * .8
    particle.mesh.scale.setScalar(.55 + (index % 3) * .24)
  })
  controls?.update(); updateLabels(); renderer?.render(scene!, camera!)
}

onMounted(async () => {
  if (!canvas.value || !host.value) return
  if (navigator.userAgent.toLowerCase().includes('jsdom')) return
  scene = new THREE.Scene()
  earthGroup = new THREE.Group(); earthGroup.rotation.y = CHINA_ROTATION.y; earthGroup.rotation.x = CHINA_ROTATION.x; scene.add(earthGroup)
  camera = new THREE.PerspectiveCamera(38, 1, .1, 100); camera.position.set(0, .35, 8.2)
  renderer = new THREE.WebGLRenderer({ canvas: canvas.value, antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.outputColorSpace = THREE.SRGBColorSpace
  const earth = new THREE.Mesh(new THREE.SphereGeometry(2, 96, 96), new THREE.MeshStandardMaterial({ map: makeEarthTexture(), roughness: .82, metalness: .08, emissive: new THREE.Color(0x061b20), emissiveIntensity: .65 }))
  earthGroup.add(earth)
  scene.add(new THREE.AmbientLight(0x7ea69d, 1.6)); const sun = new THREE.DirectionalLight(0xffe2ad, 2.4); sun.position.set(-3, 4, 6); scene.add(sun)
  const atmosphere = new THREE.Mesh(new THREE.SphereGeometry(2.07, 64, 64), new THREE.MeshBasicMaterial({ color:0x77c9c0, transparent:true, opacity:.08, side:THREE.BackSide, blending:THREE.AdditiveBlending })); earthGroup.add(atmosphere)
  controls = new OrbitControls(camera, canvas.value)
  controls.enableDamping = true; controls.dampingFactor = .045; controls.enablePan = false
  controls.minDistance = 5.8; controls.maxDistance = 11
  controls.minAzimuthAngle = -.68; controls.maxAzimuthAngle = .68
  controls.minPolarAngle = Math.PI / 2 - .42; controls.maxPolarAngle = Math.PI / 2 + .42
  controls.autoRotate = false
  controls.addEventListener('start', () => host.value?.setAttribute('data-dragging', 'true'))
  controls.addEventListener('change', () => host.value?.setAttribute('data-camera-moved', 'true'))
  buildRays(); resize(); observer = new ResizeObserver(resize); observer.observe(host.value); animate(); await nextTick()
})

watch(visibleIdioms, async () => { await nextTick(); buildRays() })
watch(() => props.selectedId, () => {
  buildRays(); focusFrames = 72
  if (earthGroup) { earthGroup.rotation.y = CHINA_ROTATION.y; earthGroup.rotation.x = CHINA_ROTATION.x }
  if (camera) { const distance = camera.position.length(); camera.position.set(0, .35, distance); camera.lookAt(0, 0, 0) }
  if (controls) { controls.autoRotate = false; controls.target.set(0, 0, 0); controls.update() }
})
onBeforeUnmount(() => { cancelAnimationFrame(frame); observer?.disconnect(); controls?.dispose(); renderer?.dispose() })
</script>

<template>
  <section ref="host" class="cosmos globe-3d" aria-label="中国成语历史地图">
    <canvas ref="canvas" class="earth-canvas" aria-label="可拖拽旋转的三维世界地图"></canvas>
    <div class="star-field" aria-hidden="true"><i v-for="n in 48" :key="n" :style="{ '--n': n }"></i></div>
    <div class="globe-heading"><span>CHINA · IDIOM CONSTELLATION</span><strong>{{ coordinateLabel }} · {{ CATALOG_TOTAL.toLocaleString() }} 条辞目</strong></div>
    <div class="label-layer">
      <button v-for="(idiom,index) in visibleIdioms" :key="idiom.id" class="space-label marker"
        :class="{ active: idiom.id === selectedId, pictured: idiom.sceneIndex !== undefined }" :data-ray-index="index"
        :aria-label="`${idiom.name}，${idiom.modernPlace}`" :aria-pressed="idiom.id === selectedId"
        @pointerenter="pauseRotation" @click.stop="emit('select',idiom); emit('open',idiom)">
        <span v-if="idiom.sceneIndex !== undefined" class="space-portrait" :style="atlasStyle(idiom.sceneIndex)"></span>
        <b>{{ idiom.name }}</b><small>{{ idiom.place }}</small>
      </button>
    </div>
    <div class="drag-hint"><span>↔</span> 中国主视角 · 拖拽旋转 · 滚轮缩放</div>
    <div v-if="!idioms.length" class="empty-map">星河寂静<br><small>换个朝代或搜索词看看</small></div>
    <div v-if="idioms.length > visibleIdioms.length" class="cluster-note">显示 {{ visibleIdioms.length }} / {{ idioms.length }} · 搜索精确定位</div>
  </section>
</template>

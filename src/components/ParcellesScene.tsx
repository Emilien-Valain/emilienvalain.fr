import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';

type Projet = { slug: string; nom: string; code: string; image: string; logo?: boolean; etiquette?: [number, number]; pos: [number, number, number]; rot: number };

const PROJETS: Projet[] = [
  { slug: 'directloc', nom: 'DirectLoc', code: 'ZK 0412', image: '/projets/directloc.webp', pos: [-2.1, 0, -0.2], rot: 0.22 },
  { slug: 'taran', nom: 'Taran Industrie', code: 'ZK 0413', image: '/projets/taran.webp', pos: [0.5, 0, -1.7], rot: -0.06 },
  { slug: 'stigey', nom: 'Stigey', code: 'ZK 0414', image: '/projets/stigey.webp', etiquette: [-1.75, 1.25], pos: [2.2, 0, 0.5], rot: -0.22 },
];

const ENCRE = '#1a1f16', PAPIER = '#f7f7f2', BATI = '#e8d3c8', HAIE = '#2f4a2e';
const PX = 50; // 1 unité de scène = 50 px de carte
const ZONE = { x: 300, y: 350, l: 1000, h: 700 }; // zone nette sous les parcelles, centrée sur (800, 700)
const LARGE = { x: 0, y: 0, l: 1600, h: 1300 }; // tout ce que la caméra peut voir (derrière elle : inutile)
const PRE = '#e3e7d8';
const HALO = '#e6e9dc'; // défonce claire sous le lettrage posé au sol

// Noms posés au sol : la rivière en italique bleu (convention IGN), les villes en capitales espacées.
const LIEUX: { nom: string; x: number; y: number; taille: number; angle: number; ville?: boolean }[] = [
  { nom: 'la Sèvre Nantaise', x: 600, y: 820, taille: 15, angle: -0.04 },
  { nom: 'LES HERBIERS', x: 560, y: 990, taille: 22, angle: -0.03, ville: true },
  { nom: 'MORTAGNE-SUR-SÈVRE', x: 1110, y: 455, taille: 14, angle: 0.02, ville: true },
];

/** Rasterise une zone de la carte SVG (+ le nom de la rivière). */
function raster(img: HTMLImageElement, z: { x: number; y: number; l: number; h: number }, k: number) {
  const c = document.createElement('canvas'); c.width = z.l * k; c.height = z.h * k;
  const g = c.getContext('2d')!; g.scale(k, k); g.translate(-z.x, -z.y);
  g.drawImage(img, 0, 0, 1600, 2000);
  g.lineJoin = 'round';
  // Sur téléphone, la rivière sort du cadre à gauche : son nom serait coupé, on ne le pose pas.
  for (const l of window.matchMedia('(min-width: 901px)').matches ? LIEUX : []) {
    g.save(); g.translate(l.x, l.y); g.rotate(l.angle);
    g.font = l.ville ? `800 ${l.taille}px "Archivo Variable", sans-serif` : `italic 500 ${l.taille}px "Archivo Variable", sans-serif`;
    g.textAlign = 'center';
    (g as any).letterSpacing = `${l.taille * (l.ville ? 0.36 : 0.08)}px`;
    g.lineWidth = l.taille * 0.25; g.strokeStyle = HALO; g.strokeText(l.nom, 0, 0);
    g.fillStyle = l.ville ? '#3e463a' : '#2c5f9e'; g.fillText(l.nom, 0, 0); g.restore();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

/** Deux textures : toute la carte en basse définition, la zone des parcelles en haute. */
function useSol() {
  const [tex, setTex] = useState<{ large: THREE.Texture; net: THREE.Texture } | null>(null);
  useEffect(() => {
    const img = new Image();
    img.onload = async () => {
      await document.fonts.ready;
      setTex({ large: raster(img, LARGE, 1.25), net: raster(img, ZONE, 2) });
    };
    img.src = '/carte-bocage.svg';
  }, []);
  return tex;
}

function Sol() {
  const tex = useSol();
  // Le point (800, 700) de la carte tombe au centre de la scène ; au-delà de la carte, un pré uni noyé dans la brume.
  const cx = (ZONE.x + ZONE.l / 2) / PX, cz = (ZONE.y + ZONE.h / 2) / PX;
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.006, 0]}>
        <planeGeometry args={[400, 400]} />
        <meshBasicMaterial color={PRE} toneMapped={false} />
      </mesh>
      {tex && (
        <>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[(LARGE.x + LARGE.l / 2) / PX - cx, -0.004, (LARGE.y + LARGE.h / 2) / PX - cz]}>
            <planeGeometry args={[LARGE.l / PX, LARGE.h / PX]} />
            <meshBasicMaterial map={tex.large} toneMapped={false} />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.002, 0]}>
            <planeGeometry args={[ZONE.l / PX, ZONE.h / PX]} />
            <meshBasicMaterial map={tex.net} toneMapped={false} />
          </mesh>
        </>
      )}
    </group>
  );
}

/** Texture d'écran : la capture, ou un logo posé sur papier quand on n'a pas de capture. */
function useEcran(src: string, logo = false) {
  const [tex, setTex] = useState<THREE.Texture | null>(null);
  useEffect(() => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas'); c.width = 1440; c.height = 900;
      const g = c.getContext('2d')!;
      if (!logo) g.drawImage(img, 0, 0, 1440, 900);
      else {
        g.fillStyle = PAPIER; g.fillRect(0, 0, 1440, 900);
        const w = 900, h = (img.height / img.width) * w; g.drawImage(img, (1440 - w) / 2, 250, w, h);
        g.fillStyle = ENCRE; g.font = '600 54px "Archivo Variable", sans-serif'; g.textAlign = 'center';
        g.fillText('Réservation en ligne · head spa', 720, 640);
      }
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; setTex(t);
    };
    img.src = src;
  }, [src, logo]);
  return tex;
}

/** Étiquette de parcelle couchée au sol, lettrage de carte avec halo. */
function useEtiquette(code: string, nom: string) {
  return useMemo(() => {
    const c = document.createElement('canvas'); c.width = 1024; c.height = 256;
    const g = c.getContext('2d')!;
    g.textAlign = 'center'; g.lineJoin = 'round';
    g.font = '800 120px "Archivo Variable", sans-serif';
    g.lineWidth = 22; g.strokeStyle = HALO; g.strokeText(code, 512, 120);
    g.fillStyle = HAIE; g.fillText(code, 512, 120);
    g.font = 'italic 500 72px "Archivo Variable", sans-serif';
    g.lineWidth = 16; g.strokeText(nom, 512, 215); g.fillStyle = ENCRE; g.fillText(nom, 512, 215);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }, [code, nom]);
}

function Parcelle({ p, actif, setActif }: { p: Projet; actif: boolean; setActif: (s: string | null) => void }) {
  const tex = useEcran(p.image, p.logo);
  const etiquette = useEtiquette(p.code, p.nom);
  const groupe = useRef<THREE.Group>(null);
  const forme = useMemo(() => {
    const s = new THREE.Shape(); const r = [[-1.25, -0.8], [1.15, -0.95], [1.3, 0.75], [-1.1, 0.95]];
    s.moveTo(r[0][0], r[0][1]); r.slice(1).forEach(([x, y]) => s.lineTo(x, y)); s.closePath(); return s;
  }, []);
  useFrame((_, dt) => {
    if (!groupe.current) return;
    const cible = actif ? 0.22 : 0;
    groupe.current.position.y += (cible - groupe.current.position.y) * Math.min(1, dt * 8);
  });
  const ouvrir = (e: ThreeEvent<MouseEvent>) => { e.stopPropagation(); window.location.href = `/projets/${p.slug}`; };
  return (
    <group position={p.pos} rotation={[0, p.rot, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.003, 0.2]} scale={0.88}>
        <shapeGeometry args={[forme]} />
        <meshBasicMaterial color={ENCRE} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0.2]} scale={0.85}>
        <shapeGeometry args={[forme]} />
        <meshBasicMaterial color={actif ? '#f0ddd3' : BATI} toneMapped={false} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[p.etiquette?.[0] ?? 0, 0.01, p.etiquette?.[1] ?? 1.75]}>
        <planeGeometry args={[2.8, 0.7]} />
        <meshBasicMaterial map={etiquette} transparent depthWrite={false} toneMapped={false} />
      </mesh>
      <group ref={groupe}>
        <group position={[0, 0.78, 0]} rotation={[-0.12, 0, 0]}
          onPointerOver={(e) => { e.stopPropagation(); setActif(p.slug); document.body.style.cursor = 'pointer'; }}
          onPointerOut={() => { setActif(null); document.body.style.cursor = ''; }}
          onClick={ouvrir}>
          <mesh castShadow>
            <boxGeometry args={[2.3, 1.48, 0.05]} />
            <meshStandardMaterial color={ENCRE} roughness={0.6} />
          </mesh>
          <mesh position={[0, 0, 0.027]}>
            <planeGeometry args={[2.22, 1.39]} />
            {/* key : un matériau déjà compilé ne prend pas une texture ajoutée après coup */}
            <meshBasicMaterial key={tex ? 'capture' : 'vide'} map={tex} color={tex ? '#ffffff' : PAPIER} toneMapped={false} />
          </mesh>
        </group>
        <mesh position={[0, 0.02, -0.12]} castShadow>
          <boxGeometry args={[1.1, 0.04, 0.3]} />
          <meshStandardMaterial color={ENCRE} />
        </mesh>
      </group>
    </group>
  );
}

/** Cadrage : le canvas couvre tout le hero, mais la scène est cadrée sur la cellule `.scene` de la grille. */
function Camera({ calme, cellule }: { calme: boolean; cellule: () => DOMRect | null }) {
  const { camera, pointer, size } = useThree();
  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    const r = cellule();
    const cw = r?.width ?? size.width, cxp = r ? r.left + r.width / 2 : size.width / 2, cyp = r ? r.top + r.height / 2 : size.height / 2;
    // Focale fixée par la largeur de la cellule (40° horizontaux), puis le centre optique est déplacé sur la cellule.
    const f = cw / 2 / Math.tan((40 * Math.PI) / 360);
    cam.fov = (2 * Math.atan(size.height / 2 / f) * 180) / Math.PI;
    cam.setViewOffset(size.width, size.height, size.width / 2 - cxp, size.height / 2 - cyp, size.width, size.height);
    cam.updateProjectionMatrix();
  }, [camera, size, cellule]);
  const t0 = useRef(performance.now());
  useFrame(() => {
    // Dépliage : la caméra descend du survol zénithal vers la vue oblique, une seule fois.
    const k = calme ? 1 : Math.min(1, (performance.now() - t0.current) / 1600);
    const e = 1 - Math.pow(1 - k, 4);
    const px = calme ? 0 : pointer.x * 0.45, py = calme ? 0 : pointer.y * 0.25;
    camera.position.set(px, 12 - e * 4.2 + py, 0.5 + e * 7.2);
    camera.lookAt(0.2, 0.1, 1.2);
  });
  return null;
}

export default function ParcellesScene() {
  const [actif, setActif] = useState<string | null>(null);
  // Le rendu s'arrête quand le hero sort de l'écran : rien ne tourne pendant la lecture du reste de la page.
  const [visible, setVisible] = useState(true);
  const cadre = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = cadre.current; if (!el) return; // (le parent direct est un astro-island en display: contents, inobservable)
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el); return () => io.disconnect();
  }, []);
  // Rectangle de la cellule `.scene`, relatif au canvas (recalculé à chaque redimensionnement).
  const cellule = useMemo(() => () => {
    const el = cadre.current, c = document.querySelector('.scene');
    if (!el || !c) return null;
    const a = el.getBoundingClientRect(), b = c.getBoundingClientRect();
    return new DOMRect(b.left - a.left, b.top - a.top, b.width, b.height);
  }, []);
  const calme = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Sans souris (téléphone), la scène est figée une fois la caméra posée : on ne redessine plus que sur demande.
  const survol = typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches;
  const [posee, setPosee] = useState(false);
  useEffect(() => { const t = setTimeout(() => setPosee(true), 2200); return () => clearTimeout(t); }, []);
  return (
    <div ref={cadre} style={{ position: 'absolute', inset: 0 }} aria-hidden="true">
    <Canvas shadows dpr={survol ? [1, 2] : [1, 1.5]} camera={{ fov: 32, position: [0, 6, 6] }} gl={{ alpha: true, antialias: true }}
      frameloop={calme ? 'demand' : !visible ? 'never' : survol || !posee ? 'always' : 'demand'}>
      <fog attach="fog" args={[PRE, 13, 26]} />
      <ambientLight intensity={1.6} />
      <directionalLight position={[-4, 8, 5]} intensity={2.2} castShadow shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-6} shadow-camera-right={6} shadow-camera-top={6} shadow-camera-bottom={-6} />
      <Sol />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.001, 0]} receiveShadow>
        <planeGeometry args={[30, 30]} />
        <shadowMaterial opacity={0.3} color="#1a2a12" />
      </mesh>
      <Suspense fallback={null}>
        {PROJETS.map((p) => <Parcelle key={p.slug} p={p} actif={actif === p.slug} setActif={setActif} />)}
      </Suspense>
      <Camera calme={calme} cellule={cellule} />
    </Canvas>
    </div>
  );
}

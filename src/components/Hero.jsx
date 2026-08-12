import { useEffect, useRef } from "react";
import { useI18n } from "./I18nContext.jsx";
import Typed from "typed.js";
import * as THREE from "three";

export default function Hero() {
  const { t, lang } = useI18n();
  const canvasRef = useRef(null);
  const typedRef = useRef(null);
  const typedInstance = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const count = 400;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
      const c = Math.random();
      if (c < 0.33) { colors[i*3]=0; colors[i*3+1]=0.83; colors[i*3+2]=1; }
      else if (c < 0.66) { colors[i*3]=0; colors[i*3+1]=0.4; colors[i*3+2]=1; }
      else { colors[i*3]=0.48; colors[i*3+1]=0.18; colors[i*3+2]=1; }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({ size: 0.05, vertexColors: true, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending });
    const particles = new THREE.Points(geo, mat);
    scene.add(particles);

    const lineMat = new THREE.LineBasicMaterial({ color: 0x00d4ff, transparent: true, opacity: 0.15 });
    let linesMesh = null;
    camera.position.z = 5;

    let mx = 0, my = 0;
    const onMove = (e) => { mx = (e.clientX / window.innerWidth - 0.5) * 2; my = (e.clientY / window.innerHeight - 0.5) * 2; };
    window.addEventListener("mousemove", onMove);

    const animate = () => {
      requestAnimationFrame(animate);
      particles.rotation.y += 0.001;
      particles.rotation.x += 0.0005;
      camera.position.x += (mx * 0.5 - camera.position.x) * 0.05;
      camera.position.y += (-my * 0.5 - camera.position.y) * 0.05;
      camera.lookAt(scene.position);

      if (linesMesh) scene.remove(linesMesh);
      const lp = [];
      const arr = geo.attributes.position.array;
      for (let i = 0; i < count; i++) {
        for (let j = i + 1; j < count; j++) {
          const dx = arr[i*3]-arr[j*3], dy = arr[i*3+1]-arr[j*3+1], dz = arr[i*3+2]-arr[j*3+2];
          if (Math.sqrt(dx*dx+dy*dy+dz*dz) < 1.5) {
            lp.push(arr[i*3], arr[i*3+1], arr[i*3+2], arr[j*3], arr[j*3+1], arr[j*3+2]);
          }
        }
      }
      if (lp.length) {
        const lg = new THREE.BufferGeometry();
        lg.setAttribute("position", new THREE.Float32BufferAttribute(lp, 3));
        linesMesh = new THREE.LineSegments(lg, lineMat);
        scene.add(linesMesh);
      }
      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose(); geo.dispose(); mat.dispose(); lineMat.dispose();
    };
  }, []);

  useEffect(() => {
    if (!typedRef.current) return;
    typedInstance.current = new Typed(typedRef.current, {
      strings: [t("hero.typed1"), t("hero.typed2"), t("hero.typed3")],
      typeSpeed: 80, backSpeed: 50, backDelay: 2000, loop: true, showCursor: true, cursorChar: "|",
    });
    return () => typedInstance.current?.destroy();
  }, [lang, t]);

  const scrollTo = (id) => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: "smooth" }); };

  return (
    <section id="hero" className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      <canvas ref={canvasRef} id="particles-canvas" />
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <div className="mb-8 flex justify-center">
          <img src="/images/logo.jpg" alt="EGOS CODE" className="object-contain max-h-[100px] w-auto drop-shadow-[0_0_30px_rgba(0,212,255,0.3)]" />
        </div>
        <div className="mb-10">
          <span ref={typedRef} className="text-2xl md:text-4xl font-bold gradient-text neon-text-glow" />
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button onClick={() => scrollTo("services")} className="btn-neon btn-neon-filled">{t("hero.ctaServices")}</button>
          <button onClick={() => scrollTo("contact")} className="btn-neon">{t("hero.ctaContact")}</button>
        </div>
      </div>
      <div className="scroll-indicator" onClick={() => scrollTo("services")}>
        <span className="text-white/50 text-sm">{t("hero.scroll")}</span>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-egos-cyan">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </div>
    </section>
  );
}

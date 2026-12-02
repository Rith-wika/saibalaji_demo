import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react";

const HeroScene = lazy(() => import("./HeroScene"));

class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

const webglAvailable = () => {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
};

/**
 * Decorative 3D layer over the hero video. It loads only when the visitor
 * allows motion and the device supports WebGL, pauses when off-screen,
 * and uses a lighter scene on small or low-power devices.
 */
const Hero3D = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [lite, setLite] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !webglAvailable()) return;
    setLite(window.innerWidth < 768 || (navigator.hardwareConcurrency ?? 8) <= 4);
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="absolute inset-0 pointer-events-none">
      {enabled && (
        <Boundary>
          <Suspense fallback={null}>
            <HeroScene visible={visible} lite={lite} />
          </Suspense>
        </Boundary>
      )}
    </div>
  );
};

export default Hero3D;

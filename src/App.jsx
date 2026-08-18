import React, { Suspense, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Preload } from '@react-three/drei';
import { HeroKingdom } from './components/3d/HeroKingdom';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';

// Sections
import { HeroSection } from './sections/HeroSection';
import { BrandStorySection } from './sections/BrandStorySection';
import { FoundersSection } from './sections/FoundersSection';
import { ProductsSection } from './sections/ProductsSection';
import { CapabilitiesSection } from './sections/CapabilitiesSection';
import { PhilosophySection } from './sections/PhilosophySection';
import { WhyRavanCoreSection } from './sections/WhyRavanCoreSection';
import { TimelineSection } from './sections/TimelineSection';
import { CtaSection } from './sections/CtaSection';

export default function App() {
  const containerRef = useRef();

  return (
    <>
      <Navigation />
      
      <div className="canvas-container">
        <Canvas camera={{ position: [0, 0, 10], fov: 45 }}>
          <color attach="background" args={['#0a0a0c']} />
          <ambientLight intensity={0.2} />
          <directionalLight position={[10, 10, 5]} intensity={1} color="#ffbf00" />
          <directionalLight position={[-10, 5, -5]} intensity={1} color="#dc143c" />
          
          <Suspense fallback={null}>
            {/* The 3D world elements will be rendered here */}
            {/* We will pass scroll progress or use R3F ScrollControls later if needed, but since we are doing simple parallax, we can just use normal HTML scrolling and sync camera/objects based on window scroll */}
            <HeroKingdom />
            <Environment preset="city" />
            <Preload all />
          </Suspense>
        </Canvas>
      </div>

      <main ref={containerRef} style={{ position: 'relative', zIndex: 1 }}>
        <HeroSection />
        <BrandStorySection />
        <FoundersSection />
        <ProductsSection />
        <CapabilitiesSection />
        <PhilosophySection />
        <WhyRavanCoreSection />
        <TimelineSection />
        <CtaSection />
      </main>

      <Footer />
    </>
  );
}

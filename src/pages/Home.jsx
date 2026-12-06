import { useCallback, useState } from 'react';
import { LayoutGroup } from 'motion/react';
import Navbar from '../components/v2/Navbar';
import Footer from '../components/v2/Footer';
import BuildLog from '../components/v2/BuildLog';
import Intro from '../components/studio/Intro';
import StudioHero from '../components/studio/StudioHero';
import ProjectIndex from '../components/studio/ProjectIndex';
import ProjectScenes from '../components/studio/ProjectScenes';
import StudioAbout from '../components/studio/StudioAbout';
import ArchiveList from '../components/studio/ArchiveList';
import StudioContact from '../components/studio/StudioContact';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

// The previous homepage sections (v2 Hero, FeaturedWork, CapabilitiesPreview,
// Process, AboutSection, OtherWork) are kept in components/v2 so they can be
// restored. ContactSection is still used by the Work, About and Capabilities pages.
export default function Home() {
  useDocumentMeta(
    'Product Designer & AI Product Engineer',
    'I design and build AI-powered products, combining product thinking, design and emerging AI technologies. Based in Lagos, Nigeria, available for remote work.'
  );

  const [index, setIndex] = useState({ open: false, focusId: null, origin: null });

  const openIndex = useCallback((focusId, origin) => {
    setIndex({ open: true, focusId, origin });
  }, []);

  const closeIndex = useCallback(() => {
    setIndex((current) => ({ ...current, open: false }));
  }, []);

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary">
      <Intro />
      <Navbar transparentAtTop />
      <main id="main-content">
        <LayoutGroup id="projects">
          <StudioHero open={index.open} onOpen={openIndex} />
          <ProjectIndex
            open={index.open}
            focusId={index.focusId}
            origin={index.origin}
            onClose={closeIndex}
          />
        </LayoutGroup>
        <ProjectScenes />
        {/* Below-the-fold sections render lazily (content-visibility). */}
        <div className="studio-defer">
          <StudioAbout />
        </div>
        <div className="studio-defer">
          <ArchiveList />
        </div>
        <div className="studio-defer">
          <BuildLog />
        </div>
        <div className="studio-defer">
          <StudioContact />
        </div>
      </main>
      <div className="studio-defer">
        <Footer />
      </div>
    </div>
  );
}

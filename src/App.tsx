import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { DEFAULT_PORTFOLIO_DATA } from './data/defaultPortfolio.ts';
import type { TabId } from './types/portfolio.ts';
import { TopBar } from './components/TopBar.tsx';
import { HomeTab } from './components/HomeTab.tsx';
import { AboutTab } from './components/AboutTab.tsx';
import { EducationTab } from './components/EducationTab.tsx';
import { WorkTab } from './components/WorkTab.tsx';
import { TimelineTab } from './components/TimelineTab.tsx';
import { FamilyTab } from './components/FamilyTab.tsx';

const VALID_TABS: TabId[] = [
  'home',
  'about',
  'education',
  'work',
  'timeline',
  'family',
];

function getInitialTab(): TabId {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace('#', '') as TabId;
  return VALID_TABS.includes(hash) ? hash : 'home';
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>(getInitialTab);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as TabId;
      if (VALID_TABS.includes(hash)) {
        setActiveTab(hash);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleSelectTab = (tab: TabId) => {
    setActiveTab(tab);
    if (window.location.hash !== `#${tab}`) {
      window.history.replaceState(null, '', `#${tab}`);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fafafa] text-zinc-950">
      <TopBar
        brandName={DEFAULT_PORTFOLIO_DATA.profile.name}
        avatarUrl={DEFAULT_PORTFOLIO_DATA.profile.avatarUrl}
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
      />

      <main className="flex-1 w-full max-w-6xl mx-auto px-6 py-12 sm:py-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
          >
            {activeTab === 'home' && (
              <HomeTab data={DEFAULT_PORTFOLIO_DATA} onNavigate={handleSelectTab} />
            )}
            {activeTab === 'about' && <AboutTab data={DEFAULT_PORTFOLIO_DATA} />}
            {activeTab === 'education' && <EducationTab data={DEFAULT_PORTFOLIO_DATA} />}
            {activeTab === 'work' && <WorkTab data={DEFAULT_PORTFOLIO_DATA} />}
            {activeTab === 'timeline' && <TimelineTab data={DEFAULT_PORTFOLIO_DATA} />}
            {activeTab === 'family' && <FamilyTab data={DEFAULT_PORTFOLIO_DATA} />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

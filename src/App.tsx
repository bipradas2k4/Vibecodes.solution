import { useEffect, useMemo, useState } from 'react';
import { Check } from 'lucide-react';
import { PROMPTS_DATA, type PromptItem } from './data/prompts';
import {
  fetchExistingEntitlement,
  markPromptConsumedOnServer,
  startRazorpayCheckout,
} from './lib/razorpay';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MarqueeTicker } from './components/MarqueeTicker';
import { type FilterTab, PromptVault } from './components/PromptVault';
import { PromptModal } from './components/PromptModal';
import { ValueProposition } from './components/ValueProposition';
import { BeforeAfterShowcase } from './components/BeforeAfterShowcase';
import { PricingSection } from './components/PricingSection';
import { ViralReelsComingSoon } from './components/ViralReelsComingSoon';
import { AiKnowledgeGuide } from './components/AiKnowledgeGuide';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Reveal } from './components/Reveal';
import { LoadingScreen } from './components/LoadingScreen';
import {
  LegalAndInfoPage,
  type PageRoute,
} from './components/LegalAndInfoPages';
import { AntigravityGuidePage } from './components/AntigravityGuidePage';

const VALID_ROUTES = new Set<PageRoute>([
  '/',
  '/about',
  '/contact',
  '/privacy-policy',
  '/terms',
  '/refund-policy',
  '/shipping-delivery',
  '/antigravity-remote-guide',
]);

function getInitialRoute(): PageRoute {
  if (typeof window === 'undefined') return '/';
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  return VALID_ROUTES.has(path as PageRoute) ? (path as PageRoute) : '/';
}

const ROUTE_TITLES: Record<PageRoute, string> = {
  '/': 'Bepro.ai — Battle-Tested Security Prompts for AI Coders',
  '/about': 'About Us — Bepro.ai',
  '/contact': 'Contact Us — Bepro.ai',
  '/privacy-policy': 'Privacy Policy — Bepro.ai',
  '/terms': 'Terms & Conditions — Bepro.ai',
  '/refund-policy': 'Cancellation & Refund Policy — Bepro.ai',
  '/shipping-delivery': 'Shipping & Digital Delivery Policy — Bepro.ai',
  '/antigravity-remote-guide':
    'How to Control Desktop with Antigravity Agents from Mobile — Bepro.ai',
};

const CONSUMED_STORAGE_KEY = 'bepro_consumed_prompts';

function getStoredConsumedIds(): Set<string> {
  if (typeof window === 'undefined') return new Set();
  try {
    const raw = window.localStorage.getItem(CONSUMED_STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed) : new Set();
  } catch {
    return new Set();
  }
}

export function App() {
  const [route, setRoute] = useState<PageRoute>(getInitialRoute);
  const [isLoadingScreen, setIsLoadingScreen] = useState(true);
  const [loadingLabel, setLoadingLabel] = useState('LOADING BEPRO.AI');
  const [activeFilter, setActiveFilter] = useState<FilterTab>('ALL');
  const [unlockedIds, setUnlockedIds] = useState<Set<string>>(() => new Set());
  const [consumedIds, setConsumedIds] = useState<Set<string>>(
    getStoredConsumedIds
  );
  const [unlockedPromptTexts, setUnlockedPromptTexts] = useState<
    Record<string, string>
  >({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [modalPromptId, setModalPromptId] = useState<string | null>(null);
  const [isFullVaultModal, setIsFullVaultModal] = useState(false);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);

  // Merge server-verified fullPrompt texts into public prompt metadata
  const prompts: PromptItem[] = useMemo(
    () =>
      PROMPTS_DATA.map((p) =>
        p.isFree
          ? p
          : {
              ...p,
              fullPrompt: unlockedPromptTexts[p.id] || '',
            }
      ),
    [unlockedPromptTexts]
  );

  const modalPrompt = useMemo(
    () => prompts.find((p) => p.id === modalPromptId) || null,
    [prompts, modalPromptId]
  );

  const paidPromptIds = PROMPTS_DATA.filter((p) => !p.isFree).map((p) => p.id);
  const isFullVaultUnlocked = paidPromptIds.every((id) => unlockedIds.has(id));

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoadingScreen(false);
    }, 420);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.title = ROUTE_TITLES[route];
  }, [route]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(getInitialRoute());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleNavigate = (path: PageRoute) => {
    if (window.location.pathname === path) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setLoadingLabel('LOADING PAGE');
    setIsLoadingScreen(true);
    window.setTimeout(() => {
      window.history.pushState({}, '', path);
      setRoute(path);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      window.setTimeout(() => {
        setIsLoadingScreen(false);
      }, 220);
    }, 140);
  };

  const handleNavigateHome = (hash?: string) => {
    if (route !== '/') {
      setLoadingLabel('LOADING VAULT');
      setIsLoadingScreen(true);
      window.setTimeout(() => {
        window.history.pushState({}, '', hash ? `/${hash}` : '/');
        setRoute('/');
        if (hash) {
          window.setTimeout(() => {
            document
              .getElementById(hash.replace(/^#/, ''))
              ?.scrollIntoView({ behavior: 'smooth' });
          }, 80);
        } else {
          window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        }
        window.setTimeout(() => {
          setIsLoadingScreen(false);
        }, 220);
      }, 140);
      return;
    }

    if (hash) {
      document
        .getElementById(hash.replace(/^#/, ''))
        ?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    let active = true;
    const loadEntitlement = () => {
      fetchExistingEntitlement()
        .then((data) => {
          if (!active) return;
          if (data.consumedIds.length > 0) {
            setConsumedIds((prev) => {
              const merged = new Set([...prev, ...data.consumedIds]);
              try {
                window.localStorage.setItem(
                  CONSUMED_STORAGE_KEY,
                  JSON.stringify([...merged])
                );
              } catch {
                // ignore storage errors
              }
              return merged;
            });
          }
          if (data.unlockedIds.length > 0) {
            setUnlockedIds(new Set(data.unlockedIds));
            setUnlockedPromptTexts(data.unlockedPrompts);
          }
        })
        .catch(() => {
          // Entitlement remains locked if API is unreachable
        });
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      const id = win.requestIdleCallback(loadEntitlement, { timeout: 1500 });
      return () => {
        active = false;
        win.cancelIdleCallback?.(id);
      };
    }

    const timer = window.setTimeout(loadEntitlement, 300);
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const consumePaidPrompt = (promptId: string) => {
    setConsumedIds((prev) => {
      const next = new Set(prev);
      next.add(promptId);
      try {
        window.localStorage.setItem(
          CONSUMED_STORAGE_KEY,
          JSON.stringify([...next])
        );
      } catch {
        // ignore storage errors
      }
      return next;
    });
    setUnlockedPromptTexts((prev) => {
      const next = { ...prev };
      delete next[promptId];
      return next;
    });
    void markPromptConsumedOnServer(promptId);
  };

  const handleCopyPrompt = async (prompt: PromptItem) => {
    if (!prompt.isFree) {
      if (
        !unlockedIds.has(prompt.id) ||
        consumedIds.has(prompt.id) ||
        !prompt.fullPrompt
      ) {
        return;
      }
    }
    try {
      await navigator.clipboard.writeText(prompt.fullPrompt);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = prompt.fullPrompt;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedId(prompt.id);
    if (!prompt.isFree) {
      consumePaidPrompt(prompt.id);
      showToast('COPIED (1/1) — PROMPT NOW LOCKED');
    } else {
      showToast(`COPIED: ${prompt.title.toUpperCase()}`);
    }
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === prompt.id ? null : prev));
    }, 2000);
  };

  const handlePaySingle = async (prompt: PromptItem) => {
    setPaymentError(null);
    setIsProcessingPayment(true);
    try {
      const result = await startRazorpayCheckout({
        itemType: 'single',
        promptId: prompt.id,
        title: prompt.title,
      });
      if (result.verified) {
        setUnlockedIds(new Set(result.unlockedIds));
        setConsumedIds((prev) => {
          const next = new Set(prev);
          next.delete(prompt.id);
          try {
            window.localStorage.setItem(
              CONSUMED_STORAGE_KEY,
              JSON.stringify([...next])
            );
          } catch {
            // ignore
          }
          return next;
        });
        setUnlockedPromptTexts((prev) => ({
          ...prev,
          ...result.unlockedPrompts,
        }));
        showToast('PAYMENT VERIFIED — COPY ONCE BEFORE CLOSING');
      }
    } catch (err) {
      setPaymentError(
        err instanceof Error
          ? err.message
          : 'Payment failed. Prompt remains locked.'
      );
    } finally {
      setIsProcessingPayment(false);
    }
  };

  const handlePayFullVault = async () => {
    setPaymentError(null);
    setIsProcessingPayment(true);
    try {
      const result = await startRazorpayCheckout({
        itemType: 'full_vault',
        title: 'Bepro.ai Full Vault (All Pro Prompts)',
      });
      if (result.verified) {
        setUnlockedIds(new Set(result.unlockedIds));
        setConsumedIds(new Set());
        try {
          window.localStorage.removeItem(CONSUMED_STORAGE_KEY);
        } catch {
          // ignore
        }
        setUnlockedPromptTexts((prev) => ({
          ...prev,
          ...result.unlockedPrompts,
        }));
        setIsFullVaultModal(false);
        setModalPromptId(null);
        showToast('VAULT UNLOCKED — COPY EACH PROMPT ONCE');
      }
    } catch (err) {
      setPaymentError(
        err instanceof Error
          ? err.message
          : 'Payment failed. Pro prompts remain locked.'
      );
    } finally {
      setIsProcessingPayment(false);
    }
  };

  const handleOpenFullVault = () => {
    setPaymentError(null);
    setModalPromptId(null);
    setIsFullVaultModal(true);
  };

  const handleCloseModal = () => {
    setPaymentError(null);
    setModalPromptId(null);
    setIsFullVaultModal(false);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#111111]">
      <LoadingScreen isVisible={isLoadingScreen} label={loadingLabel} />
      <Navbar
        onOpenFullVault={handleOpenFullVault}
        onFilterFree={() => setActiveFilter('FREE (2)')}
        onNavigateHome={handleNavigateHome}
        currentRoute={route}
      />

      <main>
        {route === '/antigravity-remote-guide' ? (
          <AntigravityGuidePage
            onNavigate={handleNavigate}
            onUnlockGuide={() => {
              setPaymentError(null);
              setIsFullVaultModal(false);
              setModalPromptId('antigravity-mobile-desktop-pdf');
            }}
          />
        ) : route !== '/' ? (
          <LegalAndInfoPage route={route} onNavigate={handleNavigate} />
        ) : (
          <>
            <Hero />
            <MarqueeTicker />
            <Reveal>
              <PromptVault
                prompts={prompts}
                activeFilter={activeFilter}
                onFilterChange={setActiveFilter}
                unlockedIds={unlockedIds}
                consumedIds={consumedIds}
                copiedId={copiedId}
                onCopyPrompt={handleCopyPrompt}
                onOpenModal={(prompt) => {
                  setPaymentError(null);
                  setIsFullVaultModal(false);
                  setModalPromptId(prompt.id);
                }}
                onOpenFullVault={handleOpenFullVault}
              />
            </Reveal>
            <Reveal>
              <ValueProposition />
            </Reveal>
            <Reveal>
              <BeforeAfterShowcase />
            </Reveal>
            <Reveal>
              <ViralReelsComingSoon onOpenFullVault={handleOpenFullVault} />
            </Reveal>
            <Reveal>
              <AiKnowledgeGuide onNavigate={handleNavigate} />
            </Reveal>
            <Reveal>
              <PricingSection
                onSelectStarter={() => {
                  setActiveFilter('FREE (2)');
                  document
                    .getElementById('vault')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                onOpenFullVault={handleOpenFullVault}
                isFullVaultUnlocked={isFullVaultUnlocked}
              />
            </Reveal>
            <Reveal>
              <FaqSection />
            </Reveal>
          </>
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      <PromptModal
        prompt={modalPrompt}
        isFullVaultMode={isFullVaultModal}
        isUnlocked={
          modalPrompt
            ? modalPrompt.isFree || unlockedIds.has(modalPrompt.id)
            : false
        }
        isConsumed={
          modalPrompt
            ? !modalPrompt.isFree && consumedIds.has(modalPrompt.id)
            : false
        }
        isCopied={modalPrompt ? copiedId === modalPrompt.id : false}
        isProcessingPayment={isProcessingPayment}
        paymentError={paymentError}
        onClose={handleCloseModal}
        onCopyPrompt={handleCopyPrompt}
        onConsumeExport={(p) => {
          consumePaidPrompt(p.id);
          showToast('EXPORTED (1/1) — PROMPT NOW LOCKED');
        }}
        onPaySingle={handlePaySingle}
        onPayFullVault={handlePayFullVault}
      />

      {/* Crisp Flat Toast Confirmation */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2.5 rounded-full bg-[#111111] border border-[#D4FA33] px-5 py-3 text-xs font-extrabold uppercase tracking-[0.1em] text-white"
        >
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#D4FA33] text-[#111111]">
            <Check className="h-3 w-3" strokeWidth={2.5} />
          </span>
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default App;

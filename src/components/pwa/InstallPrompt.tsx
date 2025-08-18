'use client';

import { useState, useEffect } from 'react';
import { X, Download, Smartphone } from 'lucide-react';

interface InstallPromptProps {
  className?: string;
}

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function InstallPrompt({ className = '' }: InstallPromptProps) {
  const [showPrompt, setShowPrompt] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isAndroid, setIsAndroid] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    // Check if user is on mobile
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    );

    if (!isMobile) return;

    // Check if app is already installed
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches;
    if (isStandalone) return;

    // Check if user has already dismissed the prompt
    const hasDismissed = localStorage.getItem('install-prompt-dismissed');
    if (hasDismissed) return;

    // Detect iOS
    const ios = /iPad|iPhone|iPod/.test(navigator.userAgent);
    setIsIOS(ios);

    // Detect Android
    const android = /Android/.test(navigator.userAgent);
    setIsAndroid(android);

    // Listen for beforeinstallprompt event (Android)
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setShowPrompt(true);
    };

    // Show prompt for iOS after a delay
    if (ios) {
      const timer = setTimeout(() => {
        setShowPrompt(true);
      }, 5000); // Show after 5 seconds

      return () => clearTimeout(timer);
    }

    // Listen for Android install prompt
    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstall = async () => {
    if (deferredPrompt) {
      // Android install
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setShowPrompt(false);
        localStorage.setItem('install-prompt-dismissed', 'true');
      }
      setDeferredPrompt(null);
    }
  };

  const handleDismiss = () => {
    setShowPrompt(false);
    localStorage.setItem('install-prompt-dismissed', 'true');
  };

  if (!showPrompt) return null;

  return (
    <div className={`fixed bottom-4 left-4 right-4 z-50 ${className}`}>
      <div className="bg-gradient-to-r from-emerald-600 to-green-600 rounded-2xl shadow-2xl border border-emerald-500/20 backdrop-blur-xl">
        <div className="p-4">
          {/* Header */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Smartphone className="w-5 h-5 text-white" />
              <span className="text-white font-semibold text-sm">
                Installer TerraMarket
              </span>
            </div>
            <button
              onClick={handleDismiss}
              className="text-white/70 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Content */}
          <div className="text-white/90 text-sm mb-4">
            {isIOS ? (
              <div>
                                 <p className="mb-2">
                   Ajoutez TerraMarket à votre écran d&apos;accueil pour un accès rapide !
                 </p>
                <div className="bg-white/10 rounded-lg p-3 text-xs">
                  <p className="font-medium mb-1">Instructions :</p>
                  <ol className="space-y-1">
                                         <li>1. Appuyez sur l&apos;icône de partage <span className="inline-block w-3 h-3 bg-white/20 rounded mx-1">⎋</span></li>
                     <li>2. Sélectionnez &quot;Sur l&apos;écran d&apos;accueil&quot;</li>
                     <li>3. Appuyez sur &quot;Ajouter&quot;</li>
                  </ol>
                </div>
              </div>
            ) : isAndroid ? (
              <div>
                <p className="mb-2">
                  Installez TerraMarket pour un accès rapide et hors ligne !
                </p>
                <div className="bg-white/10 rounded-lg p-3 text-xs">
                  <p className="font-medium mb-1">Avantages :</p>
                  <ul className="space-y-1">
                    <li>• Accès rapide depuis l&apos;écran d&apos;accueil</li>
                    <li>• Fonctionne hors ligne</li>
                    <li>• Notifications push</li>
                  </ul>
                </div>
              </div>
            ) : (
                             <p>Ajoutez TerraMarket à votre écran d&apos;accueil pour un accès rapide !</p>
            )}
          </div>

          {/* Action Button */}
          {isAndroid && deferredPrompt && (
            <button
              onClick={handleInstall}
              className="w-full bg-white text-emerald-600 font-semibold py-3 px-4 rounded-xl hover:bg-white/90 transition-colors flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
                             Installer l&apos;application
            </button>
          )}

          {isIOS && (
            <div className="flex gap-2">
              <button
                onClick={handleDismiss}
                className="flex-1 bg-white/20 text-white font-medium py-3 px-4 rounded-xl hover:bg-white/30 transition-colors"
              >
                Plus tard
              </button>
              <button
                onClick={handleDismiss}
                className="flex-1 bg-white text-emerald-600 font-semibold py-3 px-4 rounded-xl hover:bg-white/90 transition-colors"
              >
                                 J&apos;ai compris
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

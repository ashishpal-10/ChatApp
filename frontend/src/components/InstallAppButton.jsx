import { useEffect, useState } from "react";
import { Download } from "lucide-react";

const INSTALL_PROMPT_EVENT = "chatapp:pwa-install-available";

const InstallAppButton = () => {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isInstallable, setIsInstallable] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true;

    if (isStandalone) setIsInstalled(true);

    const showInstallButton = () => {
      if (!window.__chatAppDeferredPrompt) return;
      setDeferredPrompt(window.__chatAppDeferredPrompt);
      setIsInstallable(true);
    };

    const handleBeforeInstallPrompt = (event) => {
      event.preventDefault();
      window.__chatAppDeferredPrompt = event;
      setDeferredPrompt(event);
      setIsInstallable(true);
    };

    const handleAppInstalled = () => {
      window.__chatAppDeferredPrompt = null;
      setDeferredPrompt(null);
      setIsInstallable(false);
      setIsInstalled(true);
    };

    showInstallButton();
    window.addEventListener(INSTALL_PROMPT_EVENT, showInstallButton);
    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.removeEventListener(INSTALL_PROMPT_EVENT, showInstallButton);
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  if (!isInstallable || isInstalled) return null;

  const handleInstall = async () => {
    if (!deferredPrompt) return;

    try {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === "accepted") setIsInstalled(true);
    } catch {
      setIsInstalled(false);
    }

    window.__chatAppDeferredPrompt = null;
    setDeferredPrompt(null);
    setIsInstallable(false);
  };

  return (
    <button
      onClick={handleInstall}
      className="flex items-center gap-2 rounded-xl border border-violet-500/40 bg-violet-600/20 px-3 py-2 text-violet-200 transition-all duration-300 hover:bg-violet-500 hover:text-white sm:px-4"
      aria-label="Install App"
    >
      <Download className="h-5 w-5" />
      <span className="hidden font-medium sm:block">Install App</span>
    </button>
  );
};

export default InstallAppButton;

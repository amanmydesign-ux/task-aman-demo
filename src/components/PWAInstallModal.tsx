import React from 'react';
import {
  Check,
  Compass,
  Download,
  Laptop,
  Monitor,
  Share,
  Smartphone,
  Tablet,
  X,
} from 'lucide-react';
import type { PWAInstallState } from '../hooks/usePWAInstall';

interface PWAInstallModalProps {
  pwa: PWAInstallState;
  onClose: () => void;
}

export const PWAInstallModal: React.FC<PWAInstallModalProps> = ({
  pwa,
  onClose,
}) => {
  const { isInstallable, isIOS, isAndroid, deviceType, install, isInstalled } =
    pwa;

  const handleNativeInstall = async () => {
    await install();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pwa-install-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-md bg-white border border-slate-200 rounded-2xl shadow-2xl p-6 overflow-hidden">
        {/* Top Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-slate-900 flex items-center justify-center shrink-0 shadow-sm border border-slate-800">
              <img
                src="/icon.svg"
                alt="Audit Working Paper Pro Logo"
                className="w-8 h-8 rounded-md"
              />
            </div>
            <div>
              <h2
                id="pwa-install-title"
                className="font-display text-base font-bold text-slate-950"
              >
                {deviceType === 'mobile'
                  ? 'Add to Home Screen'
                  : 'Install Audit Working Paper Pro'}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Fast offline access · Standalone app window
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close installation dialog"
            className="p-1.5 text-slate-400 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Status or Direct Action */}
        <div className="mt-5 space-y-4">
          {isInstalled ? (
            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-center">
              <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto mb-2">
                <Check className="w-5 h-5 stroke-[2.5]" />
              </div>
              <p className="text-sm font-semibold text-emerald-950">
                Application is Already Installed!
              </p>
              <p className="text-xs text-emerald-800 mt-1">
                You are currently running Audit Working Paper Pro as a standalone
                app or home screen launcher.
              </p>
            </div>
          ) : isInstallable ? (
            <div className="space-y-3">
              <p className="text-xs text-slate-600 leading-relaxed">
                Click below to add <strong>Audit Working Paper Pro</strong> to
                your {deviceType === 'mobile' ? 'home screen' : 'computer'}. It
                launches instantly in its own standalone window without browser
                toolbars.
              </p>
              <button
                type="button"
                onClick={handleNativeInstall}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-blue-900 hover:bg-blue-950 text-white font-semibold text-sm rounded-xl shadow-sm transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>
                  {deviceType === 'mobile'
                    ? 'Add to Home Screen'
                    : 'Install Application Now'}
                </span>
              </button>
            </div>
          ) : isIOS ? (
            /* iOS Safari Instructions */
            <div className="space-y-3">
              <div className="p-3 bg-blue-50/70 border border-blue-200/80 rounded-xl text-xs text-blue-950">
                Apple iOS Safari installs web apps via the Share sheet:
              </div>
              <ol className="space-y-2.5 text-xs text-slate-700">
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-800 font-semibold flex items-center justify-center shrink-0 mt-0.5 font-mono text-[11px]">
                    1
                  </span>
                  <span>
                    Tap the <strong>Share</strong> button (
                    <Share className="w-3.5 h-3.5 inline text-blue-700" />
                    ) in Safari toolbar at the bottom or top.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-800 font-semibold flex items-center justify-center shrink-0 mt-0.5 font-mono text-[11px]">
                    2
                  </span>
                  <span>
                    Scroll down and tap <strong>Add to Home Screen</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-800 font-semibold flex items-center justify-center shrink-0 mt-0.5 font-mono text-[11px]">
                    3
                  </span>
                  <span>
                    Tap <strong>Add</strong> in the top-right corner to finish.
                  </span>
                </li>
              </ol>
            </div>
          ) : isAndroid ? (
            /* Android Instructions */
            <div className="space-y-3">
              <p className="text-xs text-slate-600 leading-relaxed">
                To install on your Android device:
              </p>
              <ol className="space-y-2.5 text-xs text-slate-700">
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-800 font-semibold flex items-center justify-center shrink-0 mt-0.5 font-mono text-[11px]">
                    1
                  </span>
                  <span>
                    Tap the browser menu (<strong>⋮</strong> or three dots in top
                    right).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-800 font-semibold flex items-center justify-center shrink-0 mt-0.5 font-mono text-[11px]">
                    2
                  </span>
                  <span>
                    Select <strong>Add to Home screen</strong> or{' '}
                    <strong>Install app</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-800 font-semibold flex items-center justify-center shrink-0 mt-0.5 font-mono text-[11px]">
                    3
                  </span>
                  <span>Follow prompt to confirm installation.</span>
                </li>
              </ol>
            </div>
          ) : (
            /* Desktop / Laptop Chrome / Edge / Firefox Instructions */
            <div className="space-y-3">
              <p className="text-xs text-slate-600 leading-relaxed">
                In your computer browser (Chrome, Edge, Brave, or Opera):
              </p>
              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-xs text-slate-700">
                <div className="flex items-center gap-2 font-medium text-slate-900">
                  <Download className="w-4 h-4 text-blue-900" />
                  <span>Option 1: Address Bar Icon</span>
                </div>
                <p className="pl-6 text-slate-600">
                  Click the <strong>Install</strong> icon on the right side of
                  your browser URL address bar.
                </p>

                <div className="flex items-center gap-2 font-medium text-slate-900 pt-1">
                  <Compass className="w-4 h-4 text-blue-900" />
                  <span>Option 2: Browser Menu</span>
                </div>
                <p className="pl-6 text-slate-600">
                  Click browser menu (<strong>⋮</strong>) &rarr;{' '}
                  <strong>Save and share</strong> &rarr;{' '}
                  <strong>Install Audit Working Paper Pro</strong>.
                </p>
              </div>
            </div>
          )}

          {/* Device Features Grid */}
          <div className="pt-2 border-t border-slate-100 grid grid-cols-3 gap-2 text-center">
            <div className="p-2 rounded-lg bg-slate-50 border border-slate-100">
              <Smartphone className="w-4 h-4 text-slate-700 mx-auto mb-1" />
              <div className="text-[11px] font-semibold text-slate-800">
                Mobile
              </div>
              <div className="text-[10px] text-slate-500">Touch UI</div>
            </div>
            <div className="p-2 rounded-lg bg-slate-50 border border-slate-100">
              <Tablet className="w-4 h-4 text-slate-700 mx-auto mb-1" />
              <div className="text-[11px] font-semibold text-slate-800">
                Tablet / iPad
              </div>
              <div className="text-[10px] text-slate-500">Adaptive</div>
            </div>
            <div className="p-2 rounded-lg bg-slate-50 border border-slate-100">
              {deviceType === 'desktop' ? (
                <Monitor className="w-4 h-4 text-slate-700 mx-auto mb-1" />
              ) : (
                <Laptop className="w-4 h-4 text-slate-700 mx-auto mb-1" />
              )}
              <div className="text-[11px] font-semibold text-slate-800">
                Laptop / PC
              </div>
              <div className="text-[10px] text-slate-500">Full Width</div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-full py-2 px-3 text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/80 rounded-xl transition-colors cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
};

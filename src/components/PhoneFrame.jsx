import { useState, useEffect } from "react";

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(() => window.innerWidth >= 800);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 800px)");
    const handler = (e) => setIsDesktop(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return isDesktop;
}

export default function PhoneFrame({ children }) {
  const isDesktop = useIsDesktop();

  if (!isDesktop) return children;

  return (
    <div className="frame-scene">
      <div className="iphone-device">

        {/* Side buttons */}
        <div className="iphone-btn iphone-btn--silent" />
        <div className="iphone-btn iphone-btn--vol-up" />
        <div className="iphone-btn iphone-btn--vol-down" />
        <div className="iphone-btn iphone-btn--power" />

        <div className="iphone-screen">

          {/* Status bar + Dynamic Island */}
          <div className="iphone-status-bar">
            <span className="iphone-time">9:41</span>
            <div className="dynamic-island" />
            <div className="iphone-status-icons">
              <svg width="17" height="12" viewBox="0 0 17 12" fill="currentColor">
                <rect x="0" y="3" width="3" height="9" rx="1" opacity="0.4"/>
                <rect x="4.5" y="2" width="3" height="10" rx="1" opacity="0.6"/>
                <rect x="9" y="0.5" width="3" height="11.5" rx="1" opacity="0.8"/>
                <rect x="13.5" y="0" width="3" height="12" rx="1"/>
              </svg>
              <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor">
                <path d="M8 2.4C10.6 2.4 12.9 3.5 14.5 5.2L16 3.6C13.9 1.4 11.1 0 8 0S2.1 1.4 0 3.6L1.5 5.2C3.1 3.5 5.4 2.4 8 2.4Z" opacity="0.4"/>
                <path d="M8 5.5C9.8 5.5 11.4 6.3 12.5 7.5L14 5.9C12.4 4.2 10.3 3.1 8 3.1S3.6 4.2 2 5.9L3.5 7.5C4.6 6.3 6.2 5.5 8 5.5Z" opacity="0.7"/>
                <path d="M8 8.6C9 8.6 9.9 9 10.5 9.7L8 12.5L5.5 9.7C6.1 9 7 8.6 8 8.6Z"/>
              </svg>
              <div className="iphone-battery">
                <div className="iphone-battery-body">
                  <div className="iphone-battery-fill" />
                </div>
                <div className="iphone-battery-tip" />
              </div>
            </div>
          </div>

          {/* App content */}
          <div className="iphone-app-wrapper">
            {children}
          </div>

          {/* Home indicator */}
          <div className="iphone-home-area">
            <div className="iphone-home-bar" />
          </div>

        </div>
      </div>
    </div>
  );
}

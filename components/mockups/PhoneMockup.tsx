"use client";

import { useState } from "react";
import { DeviceFrame } from "./DeviceFrame";
import { BottomNav, panelId, tabId, type TabId } from "./banking/BottomNav";
import { HomeScreen } from "./banking/HomeScreen";
import { ProfileScreen } from "./banking/ProfileScreen";
import { TransactionsScreen } from "./banking/TransactionsScreen";

/**
 * Illustrative, fictional banking app inside a DeviceFrame.
 * Tabs are real React state; the UI follows the site theme through CSS tokens.
 */
export function PhoneMockup({ className }: { className?: string }) {
  const [tab, setTab] = useState<TabId>("home");
  const [balanceHidden, setBalanceHidden] = useState(false);

  return (
    <DeviceFrame className={className}>
      <div
        key={tab}
        id={panelId(tab)}
        role="tabpanel"
        aria-labelledby={tabId(tab)}
        className="screen-enter flex min-h-0 flex-1 flex-col"
      >
        {tab === "home" && (
          <div className="device-scroll min-h-0 flex-1 overflow-y-auto">
            <HomeScreen
              hidden={balanceHidden}
              onToggleHidden={() => setBalanceHidden((v) => !v)}
              onSeeAll={() => setTab("transactions")}
            />
          </div>
        )}
        {tab === "transactions" && <TransactionsScreen />}
        {tab === "profile" && <ProfileScreen />}
      </div>
      <BottomNav active={tab} onChange={setTab} />
    </DeviceFrame>
  );
}

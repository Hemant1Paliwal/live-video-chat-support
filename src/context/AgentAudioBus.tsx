import React, { createContext, useContext, useMemo, useState } from "react";

interface AgentAudioBusContextValue {
  audioCtx: AudioContext | null;
  destination: MediaStreamAudioDestinationNode | null;
  ensureAudio: () => Promise<void>;
  reset: () => void;
}

const AgentAudioBusContext = createContext<AgentAudioBusContextValue | undefined>(
  undefined
);

export const AgentAudioBusProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [audioCtx, setAudioCtx] = useState<AudioContext | null>(null);
  const [destination, setDestination] =
    useState<MediaStreamAudioDestinationNode | null>(null);

  const ensureAudio = async () => {
    if (audioCtx && destination) return;
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const dest = ctx.createMediaStreamDestination();
    setAudioCtx(ctx);
    setDestination(dest);
  };

  const reset = () => {
    if (audioCtx) {
      try {
        audioCtx.close();
      } catch {}
    }
    setAudioCtx(null);
    setDestination(null);
  };

  const value = useMemo(
    () => ({ audioCtx, destination, ensureAudio, reset }),
    [audioCtx, destination]
  );

  return (
    <AgentAudioBusContext.Provider value={value}>
      {children}
    </AgentAudioBusContext.Provider>
  );
};

export const useAgentAudioBus = () => {
  const ctx = useContext(AgentAudioBusContext);
  if (!ctx) throw new Error("useAgentAudioBus must be used within AgentAudioBusProvider");
  return ctx;
};

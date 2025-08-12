import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useConversation } from "@11labs/react";
import { Mic, MicOff, Radio, Volume2 } from "lucide-react";

interface RealtimeAgentProps {
  active: boolean;
  onSpeakingChange?: (speaking: boolean) => void;
}

export const RealtimeAgent: React.FC<RealtimeAgentProps> = ({ active, onSpeakingChange }) => {
  const [agentId, setAgentId] = useState<string>(localStorage.getItem("elevenlabs_agent_id") || "");
  const [connecting, setConnecting] = useState(false);
  const [transcript, setTranscript] = useState<string>("");
  const [responses, setResponses] = useState<string[]>([]);

  const conversation = useConversation({
    onConnect: () => setConnecting(false),
    onDisconnect: () => setConnecting(false),
    onMessage: (msg: any) => {
      try {
        const type = msg?.type || msg?.message?.type;
        const text = msg?.text || msg?.message?.text || msg?.message || "";
        if (!text) return;
        if (type && String(type).toLowerCase().includes("transcript")) {
          // Tentative or final transcript
          setTranscript(text);
        } else {
          // Agent response line
          setResponses((prev) => [...prev, String(text)]);
        }
      } catch (err) {
        console.log("err = " , err) ; 
      }
    },
  });

  const { status, isSpeaking } = conversation;

  useEffect(() => {
    onSpeakingChange?.(!!isSpeaking);
  }, [isSpeaking, onSpeakingChange]);

  const canStart = useMemo(() => !!agentId && status !== "connected" && !connecting, [agentId, status, connecting]);
  const canEnd = useMemo(() => status === "connected" && !connecting, [status, connecting]);

  const start = useCallback(async () => {
    if (!agentId) return;
    setConnecting(true);
    try {
      // Explain mic usage upfront in your UI; here we directly request.
      await navigator.mediaDevices.getUserMedia({ audio: true });
      await conversation.startSession({ agentId });
    } catch (e) {
      console.error(e);
      setConnecting(false);
    }
  }, [agentId, conversation]);

  const end = useCallback(async () => {
    try {
      await conversation.endSession();
    } catch (e) {
      console.error(e);
    }
  }, [conversation]);

  // React to parent call lifecycle
  useEffect(() => {
    if (active && canStart) start();
    if (!active && canEnd) end();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  const saveSettings = () => {
    localStorage.setItem("elevenlabs_agent_id", agentId);
  };

  return (
    <Card>
      <CardHeader className="flex items-center justify-between space-y-0">
        <CardTitle className="text-base">AI Support Agent (Realtime)</CardTitle>
        <div className="flex items-center gap-2">
          <Badge variant={status === "connected" ? "default" : "secondary"}>
            <Radio className="mr-1" /> {status === "connected" ? "Connected" : connecting ? "Connecting…" : "Idle"}
          </Badge>
          <Badge variant={isSpeaking ? "default" : "secondary"}>
            <Volume2 className="mr-1" /> {isSpeaking ? "Speaking" : "Silent"}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="md:col-span-2 space-y-2">
            <Label htmlFor="agent">Public Agent ID</Label>
            <Input
              id="agent"
              placeholder="Enter your public Agent ID"
              value={agentId}
              onChange={(e) => setAgentId(e.target.value)}
            />
          </div>
          <div className="flex items-end">
            <Button variant="secondary" className="w-full" onClick={saveSettings} disabled={!agentId}>
              Save
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          <div className="text-xs uppercase tracking-wide text-muted-foreground">Live Transcript</div>
          <div className="min-h-16 rounded-md border p-3 text-sm">
            {transcript ? <span className="opacity-90">{transcript}</span> : <span className="opacity-50">Speak to the agent…</span>}
          </div>
        </div>

        {!!responses.length && (
          <div className="space-y-2">
            <div className="text-xs uppercase tracking-wide text-muted-foreground">Agent Replies</div>
            <ul className="text-sm space-y-1">
              {responses.slice(-6).map((t, i) => (
                <li key={i}>• {t}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex gap-2">
          <Button onClick={start} disabled={!canStart}>
            <Mic className="mr-2" /> Start Agent
          </Button>
          <Button variant="destructive" onClick={end} disabled={!canEnd}>
            <MicOff className="mr-2" /> End Agent
          </Button>
        </div>

       
      </CardContent>
    </Card>
  );
};

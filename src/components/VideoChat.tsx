import React, { useCallback, useEffect, useRef, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAgentAudioBus } from "@/context/AgentAudioBus";
import { Phone, PhoneOff } from "lucide-react";

export interface VideoChatProps {
  onStart?: () => void;
  onEnd?: () => void;
  agentSpeaking?: boolean;
}

export const VideoChat: React.FC<VideoChatProps> = ({ onStart, onEnd, agentSpeaking }) => {
  const localVideoRef = useRef<HTMLVideoElement | null>(null);

  const { reset } = useAgentAudioBus();

  const [active, setActive] = useState(false);
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);

  const setupStreams = useCallback(async () => {
    const media = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
    setLocalStream(media);
    if (localVideoRef.current) {
      localVideoRef.current.srcObject = media;
      await localVideoRef.current.play().catch(() => {});
    }
  }, []);

  const startCall = useCallback(async () => {
    try {
      await setupStreams();
      setActive(true);
      onStart?.();
    } catch (e) {
      console.error(e);
    }
  }, [onStart, setupStreams]);

  const endCall = useCallback(() => {
    setActive(false);
    localStream?.getTracks().forEach((t) => t.stop());
    setLocalStream(null);
    reset();
    onEnd?.();
  }, [localStream, onEnd, reset]);

  useEffect(() => {
    return () => {
      localStream?.getTracks().forEach((t) => t.stop());
    };
  }, [localStream]);

  return (
    <Card>
      <CardHeader className="flex items-center justify-between space-y-0">
        <CardTitle className="text-base">Video Chat</CardTitle>
        <div className="flex items-center gap-2">
          <Badge variant={active ? "default" : "secondary"}>
            {active ? "In Call" : "Idle"}
          </Badge>
          <Badge variant={agentSpeaking ? "default" : "secondary"}>
            {agentSpeaking ? "Agent speaking" : "Agent idle"}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-4">
          <div className="aspect-video rounded-lg overflow-hidden border">
            <video ref={localVideoRef} playsInline autoPlay muted className="h-full w-full object-cover" />
          </div>
        </div>
        <div className="mt-4 flex items-center gap-3">
          {!active ? (
            <Button variant="hero" onClick={startCall}>
              <Phone className="mr-2" /> Start Call
            </Button>
          ) : (
            <Button variant="destructive" onClick={endCall}>
              <PhoneOff className="mr-2" /> End Call
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

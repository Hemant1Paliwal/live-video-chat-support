import React, { useEffect, useMemo, useRef, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAgentAudioBus } from "@/context/AgentAudioBus";
import { Sparkles, Volume2 } from "lucide-react";

const DEFAULT_VOICE = "9BWtsMINqrJLrRacOk9x"; // Aria

const VOICES = [
  { id: "9BWtsMINqrJLrRacOk9x", name: "Aria" },
  { id: "EXAVITQu4vr4xnSDxMaL", name: "Sarah" },
  { id: "XB0fDUnXU5powFXDhCwa", name: "Charlotte" },
  { id: "TX3LPaxmHKxFdv7VOQHJ", name: "Liam" },
  { id: "JBFqnCBsd6RMkjVDRZzb", name: "George" },
];

function generateAgentReply(userText: string) {
  const t = userText.toLowerCase();
  if (!t.trim()) return "";
  if (t.includes("refund"))
    return "I can help with refunds. Could you share your order number so I can check the details?";
  if (t.includes("price") || t.includes("cost"))
    return "Our pricing is flexible. Are you looking for a monthly or annual plan?";
  if (t.includes("help") || t.includes("issue") || t.includes("problem"))
    return "I'm here to help. Could you describe what's going wrong in a bit more detail?";
  if (t.includes("hello") || t.includes("hi"))
    return "Hi there! I'm your demo support agent. What can I help you with today?";
  return `Thanks for sharing. Here is what I suggest: ${userText}`;
}

export interface ElevenLabsTTSProps {
  latestFinalUserText: string | null;
  onSpeakingChange?: (speaking: boolean) => void;
  greetSignal?: number;
}

export const ElevenLabsTTS: React.FC<ElevenLabsTTSProps> = ({
  latestFinalUserText,
  onSpeakingChange,
  greetSignal,
}) => {
  const { audioCtx, destination, ensureAudio } = useAgentAudioBus();
  const [apiKey, setApiKey] = useState<string>(localStorage.getItem("elevenlabs_api_key") || "");
  const [voiceId, setVoiceId] = useState<string>(localStorage.getItem("elevenlabs_voice_id") || DEFAULT_VOICE);
  const [loading, setLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const speakingNodeRef = useRef<AudioBufferSourceNode | null>(null);

  useEffect(() => {
    onSpeakingChange?.(isSpeaking);
  }, [isSpeaking, onSpeakingChange]);

  const canSpeak = useMemo(() => !!apiKey && !!voiceId, [apiKey, voiceId]);

  const speak = async (text: string) => {
    if (!text.trim()) return;
    await ensureAudio();
    if (!audioCtx || !destination) return;
    setLoading(true);
    try {
      const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}` +
        `?optimize_streaming_latency=3&output_format=mp3_22050_32`, {
        method: "POST",
        headers: {
          "xi-api-key": apiKey,
          "Content-Type": "application/json",
          Accept: "audio/mpeg",
        },
        body: JSON.stringify({
          model_id: "eleven_turbo_v2_5",
          text,
          voice_settings: { stability: 0.5, similarity_boost: 0.75 },
        }),
      });
      if (!res.ok) throw new Error("TTS request failed");
      const arrayBuf = await res.arrayBuffer();
      const audioBuf = await audioCtx.decodeAudioData(arrayBuf.slice(0));
      const source = audioCtx.createBufferSource();
      source.buffer = audioBuf;
      source.connect(destination);
      // Do not connect to audioCtx.destination directly to avoid double playback;
      // audio will play from the remote video element via the injected track.

      setIsSpeaking(true);
      speakingNodeRef.current = source;
      source.onended = () => {
        setIsSpeaking(false);
        speakingNodeRef.current = null;
      };
      source.start(0);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  // React to new user transcript
  useEffect(() => {
    if (!latestFinalUserText) return;
    const reply = generateAgentReply(latestFinalUserText);
    if (reply) speak(reply);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [latestFinalUserText]);

  // Greet when a call starts
  useEffect(() => {
    if (!greetSignal) return;
    const greet = async () => {
      await speak("Hi! I'm your demo support agent. How can I help?");
    };
    greet();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [greetSignal]);

  const saveSettings = () => {
    localStorage.setItem("elevenlabs_api_key", apiKey);
    localStorage.setItem("elevenlabs_voice_id", voiceId);
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <CardTitle className="text-base">Demo Support Agent (TTS)</CardTitle>
        <div className="flex items-center gap-2 text-sm">
          <Volume2 className={"opacity-70"} />
          <span className={isSpeaking ? "font-medium" : "opacity-70"}>
            {isSpeaking ? "Speaking" : "Idle"}
          </span>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="space-y-2">
            <Label htmlFor="xi">ElevenLabs API Key</Label>
            <Input
              id="xi"
              type="password"
              placeholder="Paste your XI API key"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label>Voice</Label>
            <Select value={voiceId} onValueChange={setVoiceId}>
              <SelectTrigger>
                <SelectValue placeholder="Select a voice" />
              </SelectTrigger>
              <SelectContent>
                {VOICES.map((v) => (
                  <SelectItem key={v.id} value={v.id}>
                    {v.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" onClick={saveSettings} disabled={!apiKey}>
            Save Settings
          </Button>
          <Button
            variant="default"
            onClick={() => speak("Hi! I'm your demo support agent. How can I help?")}
            disabled={!canSpeak || loading}
          >
            <Sparkles className="mr-1" /> Test Greeting
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">
          Your API key is stored locally in your browser. For production, move secrets to a secure backend.
        </p>
      </CardContent>
    </Card>
  );
};

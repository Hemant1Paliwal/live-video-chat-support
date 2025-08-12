import React, { useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";

export interface TranscriptionPanelProps {
  active: boolean;
  onFinalText?: (text: string) => void;
}

export const TranscriptionPanel: React.FC<TranscriptionPanelProps> = ({
  active,
  onFinalText,
}) => {
  const { supported, listening, interim, finals, start, stop, reset } = useSpeechRecognition({
    interimResults: true,
    continuous: true,
  });

  useEffect(() => {
    if (!supported) return;
    if (active) {
      reset();
      start();
    } else {
      stop();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, supported]);

  useEffect(() => {
    if (!finals.length) return;
    const last = finals[finals.length - 1];
    onFinalText?.(last);
  }, [finals, onFinalText]);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <CardTitle className="text-base">Live Transcription</CardTitle>
        <Badge variant={listening ? "default" : "secondary"}>
          {supported ? (listening ? "Listening" : "Idle") : "Not supported"}
        </Badge>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="min-h-16 rounded-md border p-3 text-sm">
            {interim ? (
              <span className="opacity-80">{interim}</span>
            ) : (
              <span className="opacity-50">Speak to start transcribing…</span>
            )}
          </div>
          {!!finals.length && (
            <div className="space-y-2">
              <div className="text-xs uppercase tracking-wide text-muted-foreground">History</div>
              <ul className="text-sm space-y-1">
                {finals.slice(-6).map((t, i) => (
                  <li key={i} className="opacity-90">• {t}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

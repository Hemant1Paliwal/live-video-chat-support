import { useCallback, useEffect, useRef, useState } from "react";

interface UseSpeechRecognitionOptions {
  lang?: string;
  interimResults?: boolean;
  continuous?: boolean;
}

export interface TranscriptChunk {
  text: string;
  isFinal: boolean;
}

export function useSpeechRecognition(
  { lang = "en-US", interimResults = true, continuous = true }: UseSpeechRecognitionOptions = {}
) {
  const [supported, setSupported] = useState<boolean>(true);
  const [listening, setListening] = useState(false);
  const [interim, setInterim] = useState("");
  const [finals, setFinals] = useState<string[]>([]);
  const recognitionRef = useRef<any | null>(null);

  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setSupported(false);
      return;
    }
    const recog = new SpeechRecognition();
    recog.lang = lang;
    recog.interimResults = interimResults;
    recog.continuous = continuous;

    recog.onresult = (event: any) => {
      let interimTranscript = "";
      const newFinals: string[] = [];
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        const text = result[0].transcript;
        if (result.isFinal) newFinals.push(text.trim());
        else interimTranscript += text;
      }
      if (interimResults) setInterim(interimTranscript.trim());
      if (newFinals.length) setFinals((prev) => [...prev, ...newFinals]);
    };

    recog.onend = () => {
      setListening(false);
      if (continuous) {
        try {
          recog.start();
          setListening(true);
        } catch {}
      }
    };

    recognitionRef.current = recog;

    return () => {
      try {
        recog.stop();
      } catch {}
    };
  }, [lang, interimResults, continuous]);

  const start = useCallback(() => {
    if (!recognitionRef.current) return;
    try {
      recognitionRef.current.start();
      setListening(true);
    } catch {}
  }, []);

  const stop = useCallback(() => {
    if (!recognitionRef.current) return;
    try {
      recognitionRef.current.stop();
      setListening(false);
    } catch {}
  }, []);

  const reset = useCallback(() => {
    setInterim("");
    setFinals([]);
  }, []);

  return { supported, listening, interim, finals, start, stop, reset };
}

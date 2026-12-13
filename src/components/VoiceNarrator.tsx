import { useState, useEffect, useCallback } from 'react';
import { Volume2, VolumeX, Play, Pause } from 'lucide-react';

interface VoiceNarratorProps {
  text: string;
  autoPlay?: boolean;
  delay?: number;
}

export const VoiceNarrator = ({ text, autoPlay = false, delay = 1000 }: VoiceNarratorProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const speak = useCallback(() => {
    if ('speechSynthesis' in window) {
      // Cancel any ongoing speech
      window.speechSynthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.85;
      utterance.pitch = 1.05;
      utterance.volume = isMuted ? 0 : 0.8;
      
      // Try to find a pleasant voice
      const voices = window.speechSynthesis.getVoices();
      const preferredVoice = voices.find(v => 
        v.name.includes('Samantha') || 
        v.name.includes('Victoria') ||
        v.name.includes('Google US English')
      );
      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }
      
      utterance.onstart = () => setIsPlaying(true);
      utterance.onend = () => setIsPlaying(false);
      utterance.onerror = () => setIsPlaying(false);
      
      window.speechSynthesis.speak(utterance);
    }
  }, [text, isMuted]);

  const stop = useCallback(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
    }
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted(prev => !prev);
    if (isPlaying) {
      stop();
      if (!isMuted) {
        setTimeout(() => speak(), 100);
      }
    }
  }, [isPlaying, isMuted, speak, stop]);

  useEffect(() => {
    if (autoPlay) {
      const timer = setTimeout(() => {
        speak();
      }, delay);
      return () => clearTimeout(timer);
    }
  }, [autoPlay, delay, speak]);

  useEffect(() => {
    return () => {
      stop();
    };
  }, [stop]);

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={() => isPlaying ? stop() : speak()}
        className="w-10 h-10 rounded-full bg-terracotta/20 hover:bg-terracotta/30 flex items-center justify-center transition-all duration-300 hover:scale-110"
        aria-label={isPlaying ? 'Pause narration' : 'Play narration'}
      >
        {isPlaying ? (
          <Pause className="w-4 h-4 text-terracotta" />
        ) : (
          <Play className="w-4 h-4 text-terracotta" />
        )}
      </button>
      
      <button
        onClick={toggleMute}
        className="w-10 h-10 rounded-full bg-sage/20 hover:bg-sage/30 flex items-center justify-center transition-all duration-300 hover:scale-110"
        aria-label={isMuted ? 'Unmute' : 'Mute'}
      >
        {isMuted ? (
          <VolumeX className="w-4 h-4 text-sage-ink" />
        ) : (
          <Volume2 className="w-4 h-4 text-sage-ink" />
        )}
      </button>
      
      {isPlaying && (
        <span className="text-sm font-handwritten text-coffee/85 animate-pulse">
          narrating...
        </span>
      )}
    </div>
  );
};

export interface Character {
  id: string;
  name: string;
  englishName: string;
  role: string;
  description: string;
  avatarColor: string;
}

export interface Shot {
  id: string;
  shotNumber: number;
  timeStart: number; // in seconds
  timeEnd: number; // in seconds
  shotType: 'Extreme Close-Up' | 'Close-Up' | 'Medium Shot' | 'Wide Shot' | 'Over-the-Shoulder' | 'Bird Eye View';
  cameraMovement: string;
  visualDescription: string;
  lightingMood: string;
  runwayPrompt: string;
  klingPrompt: string;
  midjourneyPrompt: string;
}

export interface DialogueLine {
  speaker: string;
  emotion: string;
  text: string;
  audioTone: string;
}

export interface Scene {
  id: number;
  title: string;
  englishTitle: string;
  timeRange: string;
  startSec: number;
  endSec: number;
  durationSec: number;
  location: string;
  lighting: string;
  emotionalPacing: number; // 0 to 100
  summary: string;
  dialogue: DialogueLine[];
  directorNotes: string;
  bgmScore: {
    instrument: string;
    tempo: string;
    mood: string;
    ambience: 'rain' | 'cafe' | 'club' | 'wedding' | 'rain_intense';
  };
  shots: Shot[];
  keyVisualUrl?: string;
  climaxMonologue?: string;
}

export interface FilmProject {
  title: string;
  subtitle: string;
  logline: string;
  totalDurationSeconds: number;
  genre: string;
  characters: Character[];
  scenes: Scene[];
}

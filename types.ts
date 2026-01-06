
export interface ServiceInfo {
  day: string;
  time: string;
  location: string;
  title: string;
}

export interface GroundingSource {
  title?: string;
  uri?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  sources?: GroundingSource[];
}

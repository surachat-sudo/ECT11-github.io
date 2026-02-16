
export interface Candidate {
  id: string;
  name: string;
  party: string;
  votes: number;
  color: string;
  image: string;
  description: string;
  keyPolicies: string[];
}

export interface ElectionResult {
  region: string;
  winner: string;
  margin: number;
  electoralVotes: number;
}

export interface NewsItem {
  title: string;
  source: string;
  time: string;
  url: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
  sources?: Array<{ title: string; uri: string }>;
}

export interface AdminSettings {
  googleSheetUrl: string;
  parties: ManagedParty[];
}

export interface ManagedParty {
  id: string;
  name: string;
  candidateName: string;
  image: string;
  color: string;
}

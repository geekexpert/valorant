export interface AgentState {
  agents: Agent[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

export interface Agent {
    uuid:string;
    displayName:string;
    description:string;
    characterTags:any[]; // not a good idea to have any[] here, but the API returns an array of strings or null, so we need to handle that
    minimapPortrait:string;
    displayIcon:string;
}
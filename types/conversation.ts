import type { RTMClient } from 'agora-rtm';
import type { RoleId } from '@/lib/agent-persona';
import type { SupportedModel, ThinkingLevel } from '@/lib/gemini-live-models';

export interface AgoraTokenData {
  token: string;
  uid: string;
  channel: string;
  agentId?: string;
}

export interface ClientStartRequest {
  requester_id: string;
  channel_name: string;
  /** Optional; defaults to Gemini Live 1. Also accepts Gemini Live Duplex 1, Gemini 4 Live and the two 3.8 models. */
  model?: SupportedModel;
  /** Sent as `mllm.params.thinking_level`; omitted when unset (model default). */
  thinking_level?: ThinkingLevel;
  /** Selected bank character persona (defaults to 'meera'). */
  role?: RoleId;
}

export interface StopConversationRequest {
  agent_id: string;
}

export interface AgentResponse {
  agent_id: string;
  create_ts: number;
  state: string;
}

export interface AgoraRenewalTokens {
  rtcToken: string;
  rtmToken: string;
}

export interface ConversationComponentProps {
  agoraData: AgoraTokenData;
  /** Model the agent was started with, shown in the in-call pipeline chip. */
  model: SupportedModel;
  /** Selected bank character persona for portrait, voice, prompts, and labels. */
  role: RoleId;
  rtmClient: RTMClient;
  onTokenWillExpire: (uid: string) => Promise<AgoraRenewalTokens>;
  onEndConversation: () => void;
}

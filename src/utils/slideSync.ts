export interface SyncedDeckState {
  currentIndex: number;
  isPlaying: boolean;
  slide8Tab: 'dataflow' | 'audit';
  slide12Focus: number | null;
  updatedAt: number;
  sourceId: string;
}

export type SyncRole = 'audience' | 'presenter';

type SyncPacket =
  | { type: 'STATE'; state: SyncedDeckState }
  | { type: 'PING'; role: SyncRole; sourceId: string }
  | { type: 'PONG'; role: SyncRole; sourceId: string };

const CHANNEL_NAME = 'hybrid-clustering-slides-sync-v1';
const STORAGE_KEY = 'hybrid_clustering_slides_sync_state_v1';

export function createInstanceId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function loadSyncedState(): Partial<SyncedDeckState> | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SyncedDeckState>;
    return typeof parsed === 'object' && parsed !== null ? parsed : null;
  } catch {
    return null;
  }
}

export function publishDeckState(state: SyncedDeckState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota / privacy mode errors
  }

  if (typeof BroadcastChannel !== 'undefined') {
    try {
      const ch = new BroadcastChannel(CHANNEL_NAME);
      const packet: SyncPacket = { type: 'STATE', state };
      ch.postMessage(packet);
      ch.close();
    } catch {
      // Ignore BroadcastChannel errors
    }
  }
}

export function subscribeDeckSync(
  role: SyncRole,
  instanceId: string,
  callbacks: {
    onState: (state: SyncedDeckState) => void;
    onPeerSeen: (peerRole: SyncRole) => void;
    getCurrentState?: () => SyncedDeckState;
  }
): () => void {
  let channel: BroadcastChannel | null = null;

  const handlePacket = (packet: SyncPacket) => {
    if (!packet || typeof packet !== 'object') return;
    if (packet.type === 'STATE') {
      if (packet.state.sourceId === instanceId) return;
      callbacks.onState(packet.state);
      callbacks.onPeerSeen(role === 'presenter' ? 'audience' : 'presenter');
      return;
    }
    if (packet.sourceId === instanceId) return;
    if (packet.role !== role) {
      callbacks.onPeerSeen(packet.role);
    }
    if (packet.type === 'PING' && callbacks.getCurrentState) {
      try {
        channel?.postMessage({ type: 'PONG', role, sourceId: instanceId } satisfies SyncPacket);
        if (role === 'audience') {
          channel?.postMessage({ type: 'STATE', state: callbacks.getCurrentState() } satisfies SyncPacket);
        }
      } catch {
        // Ignore
      }
    }
  };

  if (typeof BroadcastChannel !== 'undefined') {
    try {
      channel = new BroadcastChannel(CHANNEL_NAME);
      channel.onmessage = (ev: MessageEvent<SyncPacket>) => {
        handlePacket(ev.data);
      };
      channel.postMessage({ type: 'PING', role, sourceId: instanceId } satisfies SyncPacket);
    } catch {
      channel = null;
    }
  }

  const handleStorage = (ev: StorageEvent) => {
    if (ev.key !== STORAGE_KEY || !ev.newValue) return;
    try {
      const parsed = JSON.parse(ev.newValue) as SyncedDeckState;
      if (parsed.sourceId === instanceId) return;
      callbacks.onState(parsed);
      callbacks.onPeerSeen(role === 'presenter' ? 'audience' : 'presenter');
    } catch {
      // Ignore invalid JSON
    }
  };

  window.addEventListener('storage', handleStorage);

  const pingInterval = window.setInterval(() => {
    if (channel) {
      try {
        channel.postMessage({ type: 'PING', role, sourceId: instanceId } satisfies SyncPacket);
      } catch {
        // Ignore
      }
    }
  }, 3000);

  return () => {
    window.clearInterval(pingInterval);
    window.removeEventListener('storage', handleStorage);
    if (channel) {
      try {
        channel.close();
      } catch {
        // Ignore
      }
    }
  };
}

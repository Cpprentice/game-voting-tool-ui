import { resetSettings, settings } from '@/providers/settingProvider'
import { GameVotesFromJSON, VotingSessionFromJSON } from '@cpprentice/gvt-client-api';
import { sessionResult, votingSession } from '@/providers/pollStateProvider';
import { useErrorQueue } from './errorProvider';
import router from '@/router';

const { showError } = useErrorQueue();

type WebSocketEvent = 'poll-state';

type EventCallback<T = any> = (data?: T) => void;

function handleWebsocketIssue(msg: string) {
    showError(msg);
    resetWebsocketConnection();
    resetSettings();
    // const router = useRouter();
    router.push('/');
}

export class WebSocketService {

    private url: string;
    private socket: WebSocket | null = null;

    constructor(url: string) {
        this.url = url;
    }

    public close() {
        this.socket?.close();
    }

    public async connect(): Promise<boolean> {
        if (this.socket) return Promise.resolve(true);
    
        let socket = new WebSocket(this.url);
        this.socket = socket;
        
        const connectionPromise = new Promise<boolean>((resolve, reject) => {
            socket.onopen = () => {
                resolve(true);
            };

            socket.onerror = (error: Event) => {
                handleWebsocketIssue('Server connection produced an error');
                reject(false);
            };


        });
    
        socket.onmessage = (message: MessageEvent) => {
          try {
            const data = JSON.parse(message.data);
            if (data === 'ping') {
                this.socket?.send('"pong"');
            } else if (Array.isArray(data)) {
                const results = data.map(g => GameVotesFromJSON(g));
                sessionResult.value = results;
            }
            else {
                const session = VotingSessionFromJSON(data);
                votingSession.value = session;
            }
          } catch (error) {
            console.error('[WebSocket] Failed to parse message:', message.data);
            handleWebsocketIssue('A parsing error occured');
          }
        };

        socket.onclose = (event: CloseEvent) => {
            handleWebsocketIssue('Connection closed unexpectedly');
        }

        return connectionPromise;
    }
}

let _gvtWebsocket: WebSocketService | null = null;
export function gvtWebsocket() {
    if (_gvtWebsocket === null) {
        _gvtWebsocket = new WebSocketService(`ws://${settings.value.hostname}:${settings.value.port}/ws/${settings.value.userId}`);
    }
    return _gvtWebsocket;
}

export function isGvtWebsocketInitialized() {
    return _gvtWebsocket != null;
}

export function resetWebsocketConnection() {
    if (_gvtWebsocket != null) {
        _gvtWebsocket.close();
    }
    _gvtWebsocket = null;
}


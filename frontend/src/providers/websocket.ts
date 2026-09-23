import { resetSettings, settings } from '@/providers/settingProvider'
import { GameVotesFromJSON, VotingSessionFromJSON, WebsocketMessageType, type WebsocketMessageType as WebsocketMessageTypeValue, type VotingSessionMessage, type WebsocketMessage, WebsocketMessageFromJSON, type VotingResultMessage, type VotingCancellationMessage } from '@cpprentice/gvt-client-api';
import {
    // resetVotes,
    // sessionResult,
    usePollEvents,
    // votingSession
} from '@/providers/pollStateProvider';
import { useErrorQueue } from './errorProvider';
import router from '@/router';

const { handleReceivedMessage } = usePollEvents();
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
    // private handlers: Record<WebsocketMessageTypeValue, (msg: WebsocketMessage) => void>;

    constructor(url: string) {
        this.url = url;
        // this.handlers = {
        //     [WebsocketMessageType.VotingSession]: this.handleVotingSession.bind(this),
        //     [WebsocketMessageType.Cancellation]: this.handleCancellation.bind(this),
        //     [WebsocketMessageType.Result]: this.handleResult.bind(this),
        // };
    }

    public close() {
        this.socket?.close();
    }

    // private handleVotingSession(message: WebsocketMessage) {
    //     const msg = message as VotingSessionMessage;
    //     votingSession.value = msg.body;
    // }

    // private handleResult(message: WebsocketMessage) {
    //     const msg = message as VotingResultMessage;
    //     sessionResult.value = msg.body;
    // }

    // private handleCancellation(message: WebsocketMessage) {
    //     const msg = message as VotingCancellationMessage;
    //     resetVotes.value = msg.body;
    // }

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
            } else {
                const message = WebsocketMessageFromJSON(data);

                handleReceivedMessage(message)
                // I moved the different handlers to another composable
                // const callback = this.handlers[message.type];
                // callback(message);
            }
            // else if (Array.isArray(data)) {
            //     const results = data.map(g => GameVotesFromJSON(g));
            //     sessionResult.value = results;
            // }
            // else {
            //     const session = VotingSessionFromJSON(data);
            //     votingSession.value = session;
            // }
          } catch (error) {
            console.error('[WebSocket] Failed to parse message:', message.data, error);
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


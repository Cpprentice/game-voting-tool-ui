import { 
    type UserResetVote,
    type GameVotes,
    type VotingSession,
    type WebsocketMessage,
    type VotingCancellationMessage,
    type VotingResultMessage,
    type VotingSessionMessage,
    instanceOfVotingSessionMessage,
    instanceOfVotingResultMessage,
    instanceOfVotingCancellationMessage,
    WebsocketMessageType
} from "@cpprentice/gvt-client-api";
import { ref } from "vue"
import { useDialogQueue } from "./dialogQueueComposable";

export const votingSession = ref<VotingSession | null>(null);
// export const sessionResult = ref<GameVotes[]>([]);
// export const resetVotes = ref<UserResetVote[]>([]);

// const gamesInPoll = ref([]);

const { enqueueDialog } = useDialogQueue();

export function usePollEvents() {
    function handleReceivedMessage(message: WebsocketMessage) {
        if (message.type == WebsocketMessageType.VotingSession) {
            votingSession.value = message.body;
        } else if ([WebsocketMessageType.Result, WebsocketMessageType.Cancellation].includes(message.type)) {
            enqueueDialog(message)
        } else {
            console.error(`Detected unsupported Message Type: "${message.type}"`)
        }
    }

    return { handleReceivedMessage }
}

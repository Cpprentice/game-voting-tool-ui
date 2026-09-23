import type { VotingCancellationMessage, VotingResultMessage } from "@cpprentice/gvt-client-api";
import { computed, ref } from "vue";


export type DialogMessageType = VotingResultMessage | VotingCancellationMessage;

const queue = ref<DialogMessageType[]>([]);
const activeDialogMessage = ref<DialogMessageType | null>(null);

export function useDialogQueue() {

    function enqueueDialog(message: DialogMessageType) {
        queue.value.push(message);
        activeDialogMessage.value = queue.value[0] ?? null;
    }

    function closeActiveDialog() {
        queue.value.shift();
        activeDialogMessage.value = queue.value[0] ?? null;
    }

    return { activeDialogMessage, enqueueDialog, closeActiveDialog }
}

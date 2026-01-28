import type { GameVotes, VotingSession } from "@cpprentice/gvt-client-api";
import { ref } from "vue"

export const votingSession = ref<VotingSession | null>(null);
export const sessionResult = ref<GameVotes[]>([]);

// const gamesInPoll = ref([]);


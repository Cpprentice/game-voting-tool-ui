<template>
    <v-row v-for="userVoting in orderedUserVotes" :key="userVoting.userName" justify="center">
        <v-chip 
            :prepend-icon="icon(userVoting)"
            :color="color(userVoting)"
            rounded="lg"
            class="mt-2"
        >
            {{ userVoting.userName }}
        </v-chip>
    </v-row>
</template>

<script setup lang="ts">

import { type UserGameVote } from "@cpprentice/gvt-client-api";
import { computed } from "vue";

const props = defineProps<{
    userVotes: Array<UserGameVote>
}>();

const orderedUserVotes = computed<Array<UserGameVote>>(() => 
    props.userVotes.toSorted((a, b) => 
        a.value - b.value || a.userName.localeCompare(b.userName)
    )
);

function icon(userGameVote: UserGameVote): string {
    if (userGameVote.value > 0) return 'mdi-thumb-up';
    if (userGameVote.value < 0) return 'mdi-thumb-down';
    return 'mdi-numeric-0-box';
}

function color(userGameVote: UserGameVote): string {
    if (userGameVote.value > 0) return 'blue';
    if (userGameVote.value < 0) return 'red';
    return 'default'
}

</script>
    
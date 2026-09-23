<template>
    <v-dialog max-width="800" min-width="800" v-model="showResultPopup" persistent>
        <v-card title="And the winner is ...">
        <v-card-text>
            <v-row>
                <v-col cols="4">
                    <v-row>
                        <v-img
                            :src="sessionResult?.[1]?.game?.coverUrl"
                            aspect-ratio="1"
                            class="mt-8"
                        ></v-img>
                    </v-row>
                    <!--<v-row v-for="userVoting in sessionResult?.[1]?.userVotes" :key="userVoting.userName" justify="center">
                        <v-chip :prepend-icon="icon(userVoting)" rounded="lg" class="mt-2">
                            {{ userVoting.userName }}
                        </v-chip>
                    </v-row>-->
                    <user-choices :userVotes="sessionResult?.[1]?.userVotes ?? []"></user-choices>
                </v-col>
                <v-col cols="4">
                    <v-row>
                        <v-img
                            :src="sessionResult?.[0]?.game?.coverUrl"
                            aspect-ratio="1"
                            class="mt-0"
                        ></v-img>
                    </v-row>
                    <user-choices :userVotes="sessionResult?.[0]?.userVotes ?? []"></user-choices>
                </v-col>
                <v-col cols="4" style="text-align: center">
                    <v-row>
                        <v-img
                            v-if="moreThanTwo"
                            :src="sessionResult?.[2]?.game?.coverUrl"
                            aspect-ratio="1"
                            class="mt-16"
                        ></v-img>
                        <v-icon v-if="!moreThanTwo" size="150" class="mt-16">mdi-plus-box-outline</v-icon>
                    </v-row>
                    <user-choices v-if="moreThanTwo" :userVotes="sessionResult?.[2]?.userVotes ?? []"></user-choices>
                </v-col>
            </v-row>
        </v-card-text>

        <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn
                text="Let's play"
                @click="closeDialog"
            ></v-btn>
        </v-card-actions>
        </v-card>
    </v-dialog>
</template>
  
<script lang="ts" setup>
import { sessionResult } from '@/providers/pollStateProvider';
import { type UserGameVote } from '@cpprentice/gvt-client-api';
import { useDialogQueue } from '@/providers/dialogQueueComposable';
import { computed } from 'vue';

const showResultPopup = computed<boolean>(() => sessionResult.value.length > 0);
const moreThanTwo = computed<boolean>(() => sessionResult.value.length > 2);
const { closeActiveDialog } = useDialogQueue();


// function icon(userGameVote: UserGameVote): string {
//     if (userGameVote.value > 0) return 'mdi-thumb-up';
//     if (userGameVote.value < 0) return 'mdi-thumb-down';
//     return 'mdi-numeric-0-box';
// }

async function closeDialog() {
    sessionResult.value = [];
}
</script>

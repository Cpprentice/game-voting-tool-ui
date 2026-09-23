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
                @click="closeActiveDialog"
            ></v-btn>
        </v-card-actions>
        </v-card>
    </v-dialog>
</template>
  
<script lang="ts" setup>
import { useDialogQueue } from '@/providers/dialogQueueComposable';
import { type VotingResultMessage } from '@cpprentice/gvt-client-api';
import { computed } from 'vue';

const { closeActiveDialog } = useDialogQueue();

const props = defineProps<{
    message: VotingResultMessage | null
}>();


const sessionResult = computed(() => props.message?.body ?? [])
const showResultPopup = computed<boolean>(() => props.message != null);
const moreThanTwo = computed<boolean>(() => (props.message?.body.length ?? 0) > 2);


</script>

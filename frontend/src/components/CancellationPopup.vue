<template>
    <v-dialog max-width="800" min-width="800" v-model="show" persistent>
        <v-card title="The voting session has been reset">
        <v-card-text>
            
            <v-row v-for="userVoting in orderedCancellationVotings" :key="userVoting.userName" justify="center">
                <v-chip 
                    :prepend-icon="icon(userVoting)"
                    :color="color(userVoting)"
                    rounded="lg"
                    class="mt-2"
                >
                    {{ userVoting.userName }}
                </v-chip>
            </v-row>
        </v-card-text>

        <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn
                text="Okay"
                @click="closeActiveDialog"
            ></v-btn>
        </v-card-actions>
        </v-card>
    </v-dialog>
</template>
  
<script lang="ts" setup>
import { useDialogQueue } from '@/providers/dialogQueueComposable';
import { type UserResetVote, type VotingCancellationMessage } from '@cpprentice/gvt-client-api';
import { computed } from 'vue';

const { closeActiveDialog } = useDialogQueue();

const props = defineProps<{
    message: VotingCancellationMessage | null
}>();

const show = computed(() => {
    return props.message != null
});
const orderedCancellationVotings = computed(() =>
    props.message?.body.toSorted((a, b) => 
        a.value - b.value || a.userName.localeCompare(b.userName)
    ) ?? []
)

function icon(userResetVote: UserResetVote): string {
    if (userResetVote.value > 0) return 'mdi-thumb-up';
    if (userResetVote.value < 0) return 'mdi-thumb-down';
    return 'mdi-numeric-0-box';
}

function color(userResetVote: UserResetVote): string {
    if (userResetVote.value > 0) return 'blue';
    if (userResetVote.value < 0) return 'red';
    return 'default'
}

</script>

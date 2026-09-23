<template>
    <v-btn-toggle
        density="compact"
        :model-value="userHasVotedReset"
        _mandatory="false"
        @update:model-value="choiceChanged"
    >
        <!--<IconTextButton icon="mdi-repeat" style="background-color: red;" active-color="red-darken-4" rounded="xl" class="mr-3">0</IconTextButton>-->
        <v-btn
            slim
            style="background-color: red;"
            active-color="red-darken-4"
            prepend-icon="mdi-repeat"
            text="0"
            variant="flat"
            rounded="lg"
            class="me-2 text-none"
            :value="1"
        >
            {{  resetVoteCount }}
        </v-btn>
        <!--<v-btn
          border="thin error"
          color="error"
          prepend-icon="mdi-email"
          text="Text"
          variant="flat"
          rounded="xl"
          class="me-2 text-none"
          size="default">
        </v-btn>-->
        </v-btn-toggle><!--slim color="error" size="small"-->
</template>

<script setup lang="ts">

import { type ResponseError } from "@cpprentice/gvt-client-api";
import { votingApi } from "@/providers/gvtApiProvider";
import { votingSession } from "@/providers/pollStateProvider";
import { computed } from "vue";
import { settings } from "@/providers/settingProvider";
import { useErrorQueue } from "@/providers/errorProvider";

const { showError } = useErrorQueue();

const resetVoteCount = computed<number>(() => votingSession.value?.resetVotes?.length ?? 0);
const userHasVotedReset = computed<number>(() => {
    return votingSession.value?.resetVotes?.find(rv => rv.userName == settings.value.username) ?? undefined != undefined ? 1 : 0
});

async function choiceChanged(newValue: number | undefined) {
    if (newValue == userHasVotedReset.value || newValue === undefined) {
        // No change means reset to zero manually
        newValue = 0;
    }
    try {
        await votingApi().setResetVote(votingSession.value?.id ?? '', settings.value.userId, newValue)
    } catch(error) {
        if (error instanceof Error) {
            if (error.name == 'FetchError') {
                showError('Could not connect to server!');
            } else if (error.name == 'ResponseError') {
                const responseError = error as ResponseError
                if (responseError.response.status == 400) {
                    showError('Invalid vote value or session already closed');
                }
                else if (responseError.response.status == 404) {
                    showError('Session, or User not valid');
                }
            }
        }
        else {
            throw error;
        }
    }
}

</script>
    
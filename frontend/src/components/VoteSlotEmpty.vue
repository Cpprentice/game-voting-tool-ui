<template>
    <v-card class="fill-height" color="grey-darken-3"
        @dragover.prevent
        @drop="onDrop"
    >
        <v-container class="fill-height justify-center pa-0">
            <v-row class="w-100" justify="center">
                <v-col cols="12" class="d-flex justify-center" justify="center">
                    <v-icon size="150">mdi-plus-box-outline</v-icon>
                </v-col>
            </v-row>
        </v-container>
    </v-card>
</template>

<script setup lang="ts">

import { useErrorQueue } from '@/providers/errorProvider';
import { votingApi } from '@/providers/gvtApiProvider';
import { votingSession } from '@/providers/pollStateProvider';
import { settings } from '@/providers/settingProvider';
import { GameFromJSON, ResponseError } from '@cpprentice/gvt-client-api';

const { showError } = useErrorQueue();

async function onDrop(event: DragEvent) {
    if (!event.dataTransfer) throw new Error('Missing dataTransfer')
    const data = JSON.parse(event.dataTransfer.getData('application/json'));
    const game = GameFromJSON(data);
    try {
        await votingApi().addGameToVoting(votingSession.value?.id || '', settings.value.userId, game.id);
    }
    catch (e) {
        if (e instanceof Error && e.name === 'ResponseError') {
            const respe = e as ResponseError;
            const message = await respe.response.text();
            showError(message);
        } else {
            throw e;
        }
    }
    console.log('Dropped:', data);
}
</script>

<template>
    <v-card class="fill-height" color="grey-darken-3"> <!-- class="my-1" w-100 -->
        <v-container class="fill-height justify-center pa-0 "><!--py-1 flex-column-->
            <!-- <v-col class="pa-0"> -->
                <v-row class="w-100" justify="center">
                    <v-col cols="12" justify="center">
                        <v-img
                            :src=gameVotes.game?.coverUrl
                            class="text-right voting-image mx-auto"
                            
                            
                            aspect-ratio="1"
                        ><!--height="90px" height="100%"--></v-img> <!-- mx-auto  pa-2-->
                    </v-col>
                </v-row>
                <v-row class="w-100" justify="center"><!-- flex-grow-0-->
                    <v-col cols="auto">
                        <div class="mt-n3">
                            <!-- v-model="choice"-->
                            <v-btn-toggle
                                :model-value="userVotes?.value"
                                rounded="md"
                                
                                
                                class="pb-0"
                                
                                
                                _mandatory="false"
                                @update:model-value="choiceChanged"
                            ><!--style="flex-direction: column; height: 100% !important;" size="24" height="40px"-->
                                <!-- width: 80px density="compact" #2196F3  style="background-color: #64B5F6;"-->
                                <!--<v-btn
                                    base-color="blue-lighten-1"
                                    active-color="blue-darken-4"
                                    class="px-1"
                                    value="1"
                                >
                                    <div class="d-flex align-center">
                                        <v-icon>mdi-thumb-up</v-icon>
                                        <span class="ml-1">{{ gameVotes.likes }}</span>
                                    </div>
                                </v-btn>-->
                                <IconTextButton
                                    icon="mdi-thumb-up"
                                    base-color="blue-lighten-1"
                                    active-color="blue-darken-4"
                                    class="px-1"
                                    :value="1"
                                >
                                    {{ gameVotes.likes }}
                                </IconTextButton>
                                <!--height: 30px;-->
                                <!-- <v-btn icon="mdi-equal" style="background-color: black; height: 30px;"></v-btn> -->
                                <!--active-color="red-darken-4"-->
                                <IconTextButton 
                                    icon="mdi-thumb-down"
                                    base-color="red-lighten-1"
                                    active-color="#821111"
                                    :value="-1"
                                >
                                    {{ gameVotes.dislikes }}
                                </IconTextButton><!--style="background-color: red;"-->
                            </v-btn-toggle>
                            <!--{{ item.choice }}-->
                        </div>
                    </v-col>
                    
                </v-row>
                <!-- <v-row justify="center" class="ma-0">
                    <v-col cols="auto">
                        <v-btn-toggle rounded="sm" disabled class="mx-1" height="30px">
                        --><!--style="flex-direction: column; height: 100% !important;"--><!--
                            <v-btn style="background-color: #2196F3; padding: 0;" >10</v-btn>
                        --><!-- <v-btn size="48" style="background-color: black; height: 30px; padding: 0;">0</v-btn> --><!--
                            <v-btn style="background-color: red; padding: 0;">0</v-btn>
                        </v-btn-toggle>
                    </v-col>
                </v-row> -->
                <!-- </v-col>
                <v-col class="pa-0"> -->
                    
                <!-- </v-row>
            </v-col> -->
        </v-container>
    </v-card>
</template>

<script setup lang="ts">

import { computed, ref } from 'vue';
import IconTextButton from './IconTextButton.vue';
import { ResponseError, type Game, type GameVotes } from '@cpprentice/gvt-client-api';
import { settings } from '@/providers/settingProvider';
import { votingApi } from '@/providers/gvtApiProvider';
import { votingSession } from '@/providers/pollStateProvider';
import { useErrorQueue } from '@/providers/errorProvider';

const props = defineProps<{
    gameVotes: GameVotes,
    // game: Game
}>();

const { showError } = useErrorQueue();

// const choice = ref<number>(0);

async function choiceChanged(newValue: number) {
    if (newValue == userVotes.value?.value || newValue === undefined) {
        // No change means reset to zero manually
        newValue = 0;
    }
    try {
        await votingApi().castVote(votingSession.value?.id ?? '', settings.value.userId, props.gameVotes?.game?.id, newValue)
    } catch(error) {
        if (error instanceof Error) {
            if (error.name == 'FetchError') {
                showError('Could not connect to server!');
            } else if (error.name == 'ResponseError') {
                const responseError = error as ResponseError
                if (responseError.response.status == 400) {
                    showError('Invalid vote value');
                }
                else if (responseError.response.status == 404) {
                    showError('Game, Session, or User not valid');
                }
            }
        }
        else {
            throw error;
        }
    }
    // console.log(newValue);
    // console.log(choice);
}

const userVotes = computed(() => props.gameVotes.userVotes.find(uv => uv.userName == settings.value.username));

// const item = ref(
// //   { src: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/281990/header.jpg?t=1513960329' }
//   { src: 'https://shared.steamstatic.com/store_item_assets/steam/apps/281990/library_600x900.jpg', choice: null}
// );

</script>
    
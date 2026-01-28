<template>
    <v-container class="fill-height py-1" fluid>
        <v-row class="fill-height">
            <v-col cols="2"
                v-for="gameVotes in votingSession?.gameVotes"
                :key="gameVotes?.game?.id"
            >
                <VoteSlotNew :gameVotes="gameVotes"/>
            </v-col>
            <v-col cols="2" v-if="votingNotFull">
                <VoteSlotEmpty></VoteSlotEmpty>
            </v-col>
        </v-row>
    </v-container>  
</template>
    
<script setup lang="ts">
  
import { ref, computed } from 'vue';
import { votingSession } from '@/providers/pollStateProvider';

// let slotData = ref([
//     { src: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/281990/header.jpg?t=1513960329', srcUpright: 'https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/281990/library_600x900.jpg', choice: null },
//     { src: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/469600/header.jpg?t=1733038104', srcUpright: 'https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/469600/library_600x900.jpg', choice: null },
// ]);

const votingNotFull = computed(() => (votingSession.value?.gameVotes?.length || 0) < 6);
  
</script>
    
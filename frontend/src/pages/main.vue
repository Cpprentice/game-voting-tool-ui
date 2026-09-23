<template>
  <div>
    <v-app-bar fixed>
      <v-row justify="center">
        <v-col justify="center" cols="auto"> <!--cols="12" offset="0" lg="8" offset-lg="2" xl="6" offset-xl="3"-->
          <v-text-field variant="outlined" label="Game Search" density="compact" :hide-details="true" width="950" @drop.prevent v-model="searchString">
            <template #prepend-inner>
              <v-icon>mdi-magnify</v-icon>
            </template>
            <template #append>
              <v-btn color="teal" @click="search">Search</v-btn>
            </template>
          </v-text-field>
        </v-col>
      </v-row>
    </v-app-bar>
    <GameList />
  </div>
</template>

<script lang="ts" setup>
import { isGvtWebsocketInitialized } from "@/providers/websocket";
import { onMounted, ref } from "vue";
import router from '@/router';

const searchString = ref("");

function search() {
  console.log(searchString.value);
}

onMounted(() => {
  if (!isGvtWebsocketInitialized()) {
    router.push('/');
  }
})

</script>

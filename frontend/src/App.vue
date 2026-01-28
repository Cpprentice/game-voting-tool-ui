<template>
  <v-app>
    <v-app-bar extended extension-height=300 fixed v-if="settings.loggedIn">
      <template v-slot:prepend>
        <v-app-bar-nav-icon></v-app-bar-nav-icon>
      </template>
      <template v-slot:append>
        <v-chip prepend-icon="mdi-account" rounded="lg" class="ml-1" v-for="userVoting in votingSession?.userVotes ?? []" :key="userVoting.userName">
          {{ userVoting.userName }} ({{ userVoting.votes }}/{{ votingSession?.gameVotes.length }})
        </v-chip>
        <!--<v-chip prepend-icon="mdi-account">CPPrentice (3/5)</v-chip>
        <v-chip prepend-icon="mdi-account" rounded="lg">TheTout (1/5)</v-chip>-->
        

        
        <v-divider vertical class="mx-3"></v-divider>
        <reset-button></reset-button>
        
      </template>
      <template v-slot:extension>
        <VotingNew></VotingNew>
      </template>
    </v-app-bar>
    <v-main class="scrollable-main">
      <router-view />
    </v-main>
    <ErrorDisplay></ErrorDisplay>
  </v-app>
</template>

<script lang="ts" setup>
import { settings } from '@/providers/settingProvider';
import { showError } from '@/providers/errorProvider';
import { onMounted } from 'vue';
import { votingSession } from '@/providers/pollStateProvider';

// onMounted(() => {
//   showError("test")
// })
</script>

<style scoped>
.scrollable-main {
  /*margin-top: 364px;*/ /* 64px app-bar + 300px extension */
  /* height: calc(100vh - 64px - 300px); */
  /* overflow-y: auto; */
}
</style>
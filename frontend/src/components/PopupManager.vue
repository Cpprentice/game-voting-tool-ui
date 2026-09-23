<template>
    <div id="popup-manager">
        <!--v-if="show"-->
        <component v-if="show" :is="activeDialogComponent" :message="activeDialogMessage"></component>
    </div>
</template>
  
<script lang="ts" setup>
import { useDialogQueue } from '@/providers/dialogQueueComposable';
import { WebsocketMessageType } from '@cpprentice/gvt-client-api';
import { computed } from 'vue';
import ResultPopup from './ResultPopup.vue';
import CancellationPopup from './CancellationPopup.vue';


const { activeDialogMessage } = useDialogQueue();

const dialogComponentMap: Record<string, any> = {
    [WebsocketMessageType.Result]: ResultPopup,
    [WebsocketMessageType.Cancellation]: CancellationPopup
}


const show = computed(() => {
    return activeDialogMessage.value != null
})

const activeDialogComponent = computed(() => {
    return dialogComponentMap[activeDialogMessage.value?.type ?? ""] ?? null
})


</script>

<template>
    <div>
        <!-- TODO add fields for stacking displaying once upgraded to vuetify 4     collapsed="false" :total-visible="3" -->
        <v-snackbar-queue v-model="errorList" color="error" timeout="30000" z-index="5001" closable="true">
            <template v-slot:actions="{ props }">
                <v-btn
                    icon="$close"
                    v-bind="props"
                ></v-btn>
            </template>
        </v-snackbar-queue>
        <!-- @click="hideError(idx)"-->
        <!--<div v-for="(error, idx) in errorList" :key="error">
            <v-snackbar timeout="-1" color="error" v-model="active" z-index="5001">
                <template v-slot:text>
                    {{ error }}
                </template>

                <template v-slot:actions>
                    <v-btn
                    icon="$close"
                    @click="hideError(idx)"
                    ></v-btn>
                </template>
            </v-snackbar>
        </div>-->
    </div>
</template>

<script setup lang="ts" >
import { useErrorQueue } from '@/providers/errorProvider'
import { ref } from 'vue';

const { errorList } = useErrorQueue();

// const active = ref(true);

// async function hideError(idx: number) {
//     errorList.value.splice(idx, 1);
// }
</script>

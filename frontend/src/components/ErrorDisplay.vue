<template>
    <div>
        <div v-for="(error, idx) in errorList" :key="error">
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
        </div>
    </div>
</template>

<script setup lang="ts" >
import { errorList } from '@/providers/errorProvider'
import { ref } from 'vue';

const active = ref(true);

async function hideError(idx: number) {
    errorList.value.splice(idx, 1);
}
</script>

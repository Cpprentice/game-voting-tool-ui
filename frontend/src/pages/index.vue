<template>
    <div>
        <v-dialog max-width="500" v-model="active" persistent>
            <!-- <template v-slot:activator="{ props: activatorProps }">
                <v-btn
                v-bind="activatorProps"
                color="surface-variant"
                text="Open Dialog"
                variant="flat"
                ></v-btn>
            </template> -->

                <v-card title="GVT Login">
                <v-card-text>
                    <v-text-field v-model="settings.hostname" label="Enter the server hostname or IP" outlined dense />
                    <v-text-field v-model="settings.username" label="Enter your nickname" outlined dense @keyup.enter="onEnter"/>
                </v-card-text>

                <v-card-actions>
                    <v-spacer></v-spacer>

                    <v-btn
                        text="Login"
                        :disabled="settings.username.length == 0"
                        @click="login"
                    ></v-btn>
                </v-card-actions>
                </v-card>
            </v-dialog>
    </div>
  </template>
  
<script lang="ts" setup>
import { loadLoginFields, persistLoginFields, settings } from '@/providers/settingProvider'
import { resetApis, userApi } from '@/providers/gvtApiProvider';
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { FetchError, ResponseError } from '@cpprentice/gvt-client-api';
import { useErrorQueue } from '@/providers/errorProvider';
import { gvtWebsocket, resetWebsocketConnection } from '@/providers/websocket';

const active = ref(false);

const router = useRouter();
const { showError } = useErrorQueue();

onMounted(async () => {
    active.value = true;
    await loadLoginFields();
    resetWebsocketConnection();
});

async function onEnter() {
    if (settings.value.username.length > 0) {
        await login();
    }
}

async function login() {
    await persistLoginFields();
    resetApis();
    try {
        const timeoutInMs = 20000;
        const response = await userApi().loginUser(settings.value.username, { signal: AbortSignal.timeout(timeoutInMs) });
        settings.value.userId = response;
        const success = await gvtWebsocket().connect();
        if (success) {
            settings.value.loggedIn = true;
            router.push('main');
        }
    }
    catch (error) {
        if (error instanceof Error) {
            if (error.name == 'FetchError') {
                showError('Could not connect to server!')
            } else if (error.name == 'ResponseError') {
                const responseError = error as ResponseError
                if (responseError.response.status == 400) {
                    showError('Username already in use')
                }
            }
        }
        else {
            throw error;
        }
    }
    const _ = 42;
}
</script>

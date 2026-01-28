import { Configuration } from '@cpprentice/gvt-client-api';
import { ref } from 'vue'
import { getData, setData} from './storage';

export const settings = ref({
    // server: '192.168.0.169:8000'
    // server: 'localhost:8000',
    hostname: 'localhost',
    port: 7999,
    username: '',
    userId: '',
    loggedIn: false,
});


export let config: Configuration | null = null;

export function getConfig() {
    if (config === null) {
        config = new Configuration({
            basePath: `http://${settings.value.hostname}:${settings.value.port}`
        })
    }
    return config;
}

export function resetConfig() {
    config = null;
}

export function resetSettings() {
    settings.value.userId = '';
    settings.value.loggedIn = false;
}

export async function persistLoginFields() {
    await setData("username", settings.value.username);
    await setData("hostname", settings.value.hostname);
}

export async function loadLoginFields() {
    // console.log("username", await getData("username"));
    // console.log("hostname", await getData("hostname"));
    settings.value.username = await getData('username') ?? '';
    settings.value.hostname = await getData('hostname') ?? 'localhost';
}

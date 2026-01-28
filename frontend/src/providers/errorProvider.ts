import { ref } from "vue";

export const errorList = ref<Array<string>>([]);

export function showError(message: string) {
    errorList.value.push(message);
}
import { ref } from "vue";

const errorList = ref<Array<string>>([]);

export function useErrorQueue() {

    function showError(message: string) {
        errorList.value.push(message);
    }

    return { showError, errorList }
}

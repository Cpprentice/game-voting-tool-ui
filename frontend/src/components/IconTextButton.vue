<template>
    <v-btn v-bind="attrs">
        <div class="d-flex align-center">
            <v-icon v-if="icon">{{ icon }}</v-icon>
            <span class="ml-1"><slot /></span>
        </div>
    </v-btn>
</template>

<script setup lang="ts">
import { useAttrs, useSlots } from 'vue'

// Props
const props = defineProps<{
  icon?: string
}>()

// Inherit all other props and listeners
const attrs = useAttrs()
const slots = useSlots() // (optional, helpful if you want to check for slot content)

// Type inference for emits (optional, only needed if emitting custom events)
const emit = defineEmits<{
  (e: 'click', event: MouseEvent): void
}>()
</script>
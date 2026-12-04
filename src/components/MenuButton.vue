<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";

defineProps<{ label: string; width?: string }>();

const open = ref(false);
const root = ref<HTMLElement | null>(null);

function onDocumentMouseDown(event: MouseEvent): void {
  if (!open.value) return;
  if (root.value && !root.value.contains(event.target as Node)) open.value = false;
}

onMounted(() => document.addEventListener("mousedown", onDocumentMouseDown, true));
onBeforeUnmount(() => document.removeEventListener("mousedown", onDocumentMouseDown, true));
</script>

<template>
  <div ref="root" class="menuButton">
    <button class="simpleButton menuTrigger" type="button" :aria-expanded="open" @click="open = !open">
      {{ label }}
    </button>
    <div v-show="open" class="menuPanel" :style="width ? { width } : undefined">
      <slot />
    </div>
  </div>
</template>

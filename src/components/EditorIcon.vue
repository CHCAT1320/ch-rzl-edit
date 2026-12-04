<script setup lang="ts">
export type EditorIconName = "bpm" | "theme" | "riztime" | "line" | "object";

defineProps<{ name: EditorIconName }>();
</script>

<template>
  <svg class="railIcon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <!-- metronome -->
    <g v-if="name === 'bpm'">
      <path d="M7 19.6 12 4.4l5 15.2z" />
      <path d="M11.4 14.2 16.6 5.2" />
      <circle class="railIconAccent" cx="11.2" cy="14.9" r="1.8" />
      <path d="M2.9 9.1l1.6.6M3.1 6.6l1.5.4" />
    </g>

    <!-- palette -->
    <g v-else-if="name === 'theme'">
      <path d="M12 3.6c-4.8 0-8.4 3.6-8.4 8 0 4.5 3.6 8.1 8.4 8.1h1.1c.9 0 1.5-.6 1.5-1.4 0-.4-.2-.8-.5-1.2-.3-.3-.5-.7-.5-1.1 0-.8.6-1.4 1.5-1.4h1.5c2.3 0 4.3-1.9 4.3-4.3 0-3.8-4.1-6.7-8.9-6.7z" />
      <circle class="railIconAccent" cx="8.4" cy="8.2" r="1.35" />
      <circle class="railIconAccent" cx="12.5" cy="8.5" r="1.35" />
      <circle class="railIconAccent" cx="8.8" cy="12.6" r="1.35" />
    </g>

    <!-- clock + note -->
    <g v-else-if="name === 'riztime'">
      <path d="M18.9 13.1A7.3 7.3 0 1 0 12.2 18.5" />
      <path d="M12.2 7.3v3.7l2.6 1.5" />
      <path d="M17.4 10.1c1.3.4 2 1.4 2 2.7" />
      <path d="M17.4 10.1v7.1" />
      <circle class="railIconAccent" cx="15.7" cy="17.6" r="1.9" />
    </g>

    <!-- sliders -->
    <g v-else-if="name === 'line'">
      <path d="M4.2 6.2h15.6M4.2 18h15.6" />
      <path d="M4.2 12.1h3.1M16.7 12.1h3.1" />
      <circle class="railIconAccentCircle" cx="12" cy="12.1" r="2.5" />
    </g>

    <!-- cursor + shapes -->
    <g v-else>
      <rect class="railIconAccent" x="15.1" y="4.5" width="4.9" height="4.9" rx="0.9" />
      <circle class="railIconAccentCircle" cx="9" cy="7" r="2.3" />
      <path d="M10 11.9v8.3l2.3-2.3 1.4 3.1 2.1-.9-1.4-3.1h3.3z" />
    </g>
  </svg>
</template>

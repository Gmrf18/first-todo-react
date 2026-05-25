<!-- Vue 3 (Composition API + <script setup>): props con defineProps,
     eventos con defineEmits. El tipado es por genericos de TypeScript. -->
<script setup lang="ts">
defineProps<{
  title: string;
}>();

const emit = defineEmits<{
  remove: [];
}>();
</script>

<template>
  <li class="card">
    <span>{{ title }}</span>
    <button @click="emit('remove')">x</button>
  </li>
</template>

<!-- Uso por el padre (template):
     <Card :title="card.title" @remove="onRemove(card.id)" /> -->

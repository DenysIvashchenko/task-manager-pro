<template>
    <div class="card">
        <p>{{ todo.title }}</p>
        <p>{{ todo.description }}</p>
        <p :class="todo.completed ? 'done': 'noteYet'"></p>
    </div>
</template>

<script setup lang="ts">
import type { Todo } from '~/types/todo.type';
const todo = defineProps<Todo>()

</script>

<style scoped>
.card {
    display: flex;
    align-items: center;
    flex-direction: column;
    gap: 5px;
    border: 1px solid blueviolet;
    border-radius: 10px;
    padding: 10px;
}

.done {
    height: 3px;
    background: red;
}
.noteYet {
        height: 3px;
    background: green;
}
</style>
<template>
  <header class="shadow-sm bg-slate-400 flex justify-between">
    <h1>Task Manager</h1>
    <nav>
      <ul class="container mx-auto p4 flex justify-between gap-4">
        <li>
          <NuxtLink to="/">Home</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/about">About</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/tasks">Tasks</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/login">Login</NuxtLink>
        </li>
      </ul>
    </nav>
  </header>
</template>
<style scoped>
header {
  padding: 10px;
}
.nav li {
  list-style: none;
}
</style>
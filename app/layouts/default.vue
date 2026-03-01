<template>
  <div class="layout">
    <Header/>
    <main class="main">
      <slot />
    </main>
    <Footer/>
  </div>
</template>

<style  scoped>
    .layout {
        display: flex;
        flex-direction: column;
        height: 100%;
    }

    .main {
    flex: 1;
    padding: 24px;
    height: 100%;
    }
</style>
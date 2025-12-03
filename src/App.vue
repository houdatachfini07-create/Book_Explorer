<template>
  <div id="app">
    <nav class="nav">
      <router-link to="/">Home</router-link>
      <router-link to="/search">Search</router-link>
      <router-link to="/favorites">Favorites</router-link>
    </nav>
    <main class="container">
      <router-view />
    </main>
  </div>
</template>





<template>
  <div>
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
      <div class="container">
        <a class="navbar-brand" href="/home">Insight Hire</a>

        <div class="navbar-nav">
          <router-link class="nav-link" to="/home">Job Explorer</router-link>
          <router-link class="nav-link" to="/job-application">Job Application</router-link>
          <router-link class="nav-link" to="/todo-list">To-Do List</router-link>
        </div>
      </div>
    </nav>

    <div class="container mt-4">
      <router-view />
    </div>
  </div>
</template> 
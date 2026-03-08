<template>
  <div class="row">
    <div class="col-md-4">
      <JobList />
    </div>

    <div class="col-md-8">
      <router-view />
    </div>
  </div>
</template>

<script>
import JobList from '../components/jobs/JobList.vue'

export default {
  name: 'JobExplorer',
  components: {
    JobList
  }
}
</script>
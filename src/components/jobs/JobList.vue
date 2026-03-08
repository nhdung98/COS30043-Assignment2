<template>
  <div class="list-group">
    <router-link to="/home" class="list-group-item list-group-item-action">
      Overview
    </router-link>

    <router-link
      v-for="job in jobs"
      :key="job.job_id"
      :to="`/home/job/${job.job_id}`"
      class="list-group-item list-group-item-action"
    >
      {{ job.job_id }}
    </router-link>
  </div>
</template>

<script>
import jobs from '../../data/jobs'

export default {
  name: 'JobList',
  data() {
    return {
      jobs
    }
  }
}
</script>
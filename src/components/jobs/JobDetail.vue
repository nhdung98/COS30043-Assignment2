<template>
  <div v-if="job" class="card shadow-sm">
    <div class="card-body">
      <h3 class="card-title mb-1">{{ job.job_title }}</h3>
      <h5 class="card-subtitle mb-4 text-muted">
        {{ job.job_id }} | {{ job.company }}
      </h5>

      <div class="row mb-3">
        <div class="col-md-6">
          <p><strong>Category:</strong> {{ job.category }}</p>
          <p><strong>Location:</strong> {{ job.location }}</p>
          <p><strong>Employment Type:</strong> {{ job.employment_type }}</p>
          <p><strong>Job Level:</strong> {{ job.job_level }}</p>
          <p><strong>Salary Range:</strong> {{ job.salary_range }}</p>
        </div>

        <div class="col-md-6">
          <p><strong>Supervisor:</strong> {{ job.supervisor }}</p>
          <p><strong>Positions Available:</strong> {{ job.positions_available }}</p>
          <p><strong>Posted Date:</strong> {{ job.posted_date }}</p>
          <p><strong>Start Date:</strong> {{ job.start_date }}</p>
          <p><strong>Application Deadline:</strong> {{ job.application_deadline }}</p>
        </div>
      </div>

      <div class="mb-3">
        <h5>Description</h5>
        <p>{{ job.job_description }}</p>
      </div>

      <div class="mb-3">
        <h5>Required Skills</h5>
        <ul class="list-group list-group-flush">
          <li
            v-for="(skill, index) in job.required_skills"
            :key="'skill-' + index"
            class="list-group-item"
          >
            {{ skill }}
          </li>
        </ul>
      </div>

      <div class="mb-3">
        <h5>Preferred Qualifications</h5>
        <ul class="list-group list-group-flush">
          <li
            v-for="(qualification, index) in job.preferred_qualifications"
            :key="'qualification-' + index"
            class="list-group-item"
          >
            {{ qualification }}
          </li>
        </ul>
      </div>

      <div>
        <h5>Tags</h5>
        <span
          v-for="(tag, index) in job.tags"
          :key="'tag-' + index"
          class="badge bg-primary me-2"
        >
          {{ tag }}
        </span>
      </div>
    </div>
  </div>

  <div v-else class="alert alert-warning">
    Job not found.
  </div>
</template>

<script>
import jobs from '../../data/jobs'

export default {
  name: 'JobDetail',
  props: ['id'],
  computed: {
    job() {
      const id = this.$route.params.id
      return jobs.find(job => job.job_id === id)
    }
  }
}
</script>
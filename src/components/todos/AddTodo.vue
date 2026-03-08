<template>
  <form @submit.prevent="submitTask" class="row g-2">
    <div class="col-md-9">
      <input
        v-model="newTask"
        type="text"
        class="form-control"
        placeholder="Enter a task"
      />
    </div>

    <div class="col-md-3">
      <button type="submit" class="btn btn-primary w-100">
        Add
      </button>
    </div>
  </form>
</template>

<script>
export default {
  name: 'AddTodo',
  data() {
    return {
      newTask: ''
    }
  },
  methods: {
    submitTask() {
      if (!this.newTask.trim()) return

      this.$emit('add-task', this.newTask)
      this.newTask = ''
    }
  }
}
</script>
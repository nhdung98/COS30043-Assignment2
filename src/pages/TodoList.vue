<template>
  <div class="py-4">
    <div class="container" style="max-width: 980px;">
      <div class="card shadow rounded-4 border-0">
        <div class="card-body p-4">
          <h2 class="card-title mb-1">To-Do List</h2>
          <p class="mb-4">
            Manage your job-search tasks and keep track of priorities.
          </p>

          <div class="d-flex justify-content-between align-items-center mb-3">
            <span>Total tasks: {{ tasks.length }}</span>
          </div>

          <AddTodo @add-task="addTask" />

          <div
            v-if="tasks.length === 0"
            class="text-center text-muted py-4 border rounded bg-white mt-4"
          >
            No tasks yet. Add one above to get started.
          </div>

          <div v-else class="mt-4">
            <div class="desktop-task-table table-responsive">
              <table class="table align-middle mb-0 todo-table">
                <thead class="table-light">
                  <tr>
                    <th class="ps-3">Task</th>
                    <th>Priority</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <TodoItem
                    v-for="task in tasks"
                    :key="task.id"
                    :task="task"
                    @delete-task="deleteTask"
                    @toggle-priority="togglePriority"
                  />
                </tbody>
              </table>
            </div>

            <div class="mobile-task-list">
              <div
                v-for="task in tasks"
                :key="task.id"
                class="mobile-task-card"
              >
                <div class="mobile-task-title">{{ task.text }}</div>

                <div class="mobile-task-priority">
                  <span
                    class="rounded-circle d-inline-block"
                    :class="task.priority === 'High' ? 'bg-danger' : 'bg-success'"
                    style="width: 14px; height: 14px;"
                  ></span>
                  <span>{{ task.priority }} Priority</span>
                </div>

                <div class="mobile-task-actions">
                  <button
                    class="btn btn-warning btn-sm"
                    @click="togglePriority(task.id)"
                  >
                    {{ task.priority === 'High'
                      ? 'Mark as Low Priority'
                      : 'Mark as High Priority' }}
                  </button>

                  <button
                    class="btn btn-danger btn-sm"
                    @click="deleteTask(task.id)"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import AddTodo from '../components/todos/AddTodo.vue'
import TodoItem from '../components/todos/TodoItem.vue'

export default {
  name: 'TodoList',
  components: {
    AddTodo,
    TodoItem
  },
  data() {
    return {
      tasks: [
        {
          id: 1,
          text: 'Prepare resume',
          priority: 'Low'
        },
        {
          id: 2,
          text: 'Review job requirements',
          priority: 'High'
        }
      ]
    }
  },
  methods: {
    addTask(taskText) {
      const trimmedText = taskText.trim()

      if (!trimmedText) return

      const newTask = {
        id: Date.now(),
        text: trimmedText,
        priority: 'Low'
      }

      this.tasks.unshift(newTask)
    },
    deleteTask(taskId) {
      this.tasks = this.tasks.filter(task => task.id !== taskId)
    },
    togglePriority(taskId) {
      this.tasks = this.tasks.map(task => {
        if (task.id === taskId) {
          return {
            ...task,
            priority: task.priority === 'High' ? 'Low' : 'High'
          }
        }
        return task
      })
    }
  }
}
</script>
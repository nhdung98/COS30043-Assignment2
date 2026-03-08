<template>
  <tr>
    <td class="ps-3 fw-medium">
      {{ task.text }}
    </td>

    <td>
      <div class="d-flex align-items-center gap-2">
        <span
          class="rounded-circle d-inline-block"
          :class="task.priority === 'High' ? 'bg-danger' : 'bg-success'"
          style="width: 14px; height: 14px;"
        ></span>

        <span>
          ({{ task.priority }} Priority)
        </span>
      </div>
    </td>

    <td>
      <div class="todo-actions">
        <button
          class="btn btn-warning btn-sm priority-btn"
          @click="$emit('toggle-priority', task.id)"
        >
          {{ task.priority === 'High'
            ? 'Mark as Low Priority'
            : 'Mark as High Priority' }}
        </button>

        <button
          class="btn btn-danger btn-sm delete-btn"
          @click="$emit('delete-task', task.id)"
        >
          Delete
        </button>
      </div>
    </td>
  </tr>
</template>

<script>
export default {
  name: "TodoItem",
  props: {
    task: Object
  }
}
</script>
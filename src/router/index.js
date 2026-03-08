import { createRouter, createWebHistory } from 'vue-router'

import JobExplorer from '../pages/JobExplorer.vue'
import ApplicationForm from '../pages/ApplicationForm.vue'
import TodoList from '../pages/TodoList.vue'
import JobOverview from '../components/jobs/JobOverview.vue'
import JobDetail from '../components/jobs/JobDetail.vue'

const routes = [
  {
    path: '/',
    redirect: '/home'
  },
  {
    path: '/home',
    component: JobExplorer,
    children: [
      {
        path: '',
        component: JobOverview
      },
      {
        path: 'job/:id',
        component: JobDetail,
        props: true
      }
    ]
  },
  {
    path: '/job-application',
    component: ApplicationForm
  },
  {
    path: '/todo-list',
    component: TodoList
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
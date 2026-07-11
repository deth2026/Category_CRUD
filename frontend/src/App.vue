<script setup>
import { ref } from 'vue'
import CategoryList from './components/CategoryList.vue'
import CategoryForm from './components/CategoryForm.vue'

const refreshKey = ref(0)
const refresh = () => {
  refreshKey.value++
}
</script>

<template>
  <div class="min-vh-100">
    <nav class="app-navbar">
      <div class="container">
        <span class="navbar-brand">📁 Category Manager</span>
      </div>
    </nav>
    
    <div class="container">
      <div class="row justify-content-center">
        <div class="col-lg-4 mb-4">
          <CategoryForm @category-added="refresh" />
        </div>
        <div class="col-lg-8">
          <CategoryList :key="refreshKey" />
        </div>
      </div>
    </div>
  </div>
</template>
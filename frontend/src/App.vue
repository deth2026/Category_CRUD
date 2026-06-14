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
  <div class="min-vh-100" style="background: linear-gradient(135deg, #e3f2fd 0%, #f8f9fa 100%);">
    <nav class="navbar navbar-expand-lg mb-4" style="background: linear-gradient(90deg, #2196f3 0%, #03a9f4 100%);">
      <div class="container">
        <span class="navbar-brand text-white fw-bold fs-3">📁 Category Manager</span>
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
<script setup>
import { ref } from 'vue'

const emit = defineEmits(['category-added'])
const name = ref('')
const description = ref('')
const error = ref(null)
const loading = ref(false)

const submit = async () => {
  try {
    loading.value = true
    const response = await fetch('/api/categories', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        name: name.value,
        description: description.value
      })
    })
    if (!response.ok) {
      const text = await response.text()
      throw new Error(text || 'Failed to add category')
    }
    name.value = ''
    description.value = ''
    error.value = null
    emit('category-added')
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="card border-0 shadow-lg" style="background: linear-gradient(180deg, #bbdefb 0%, #e3f2fd 100%);">
    <div class="card-header border-0 py-3" style="background: linear-gradient(90deg, #03a9f4 0%, #2196f3 100%);">
      <h5 class="mb-0 text-white d-flex align-items-center">
        <span class="me-2">✨</span> Add New Category
      </h5>
    </div>
    <div class="card-body p-4">
      <div v-if="error" class="alert alert-danger mb-3">{{ error }}</div>
      <form @submit.prevent="submit">
        <div class="mb-3">
          <label class="form-label fw-medium text-dark">Name <span class="text-danger">*</span></label>
          <input v-model="name" class="form-control form-control-lg" 
                 style="border: 2px solid #90caf9; background: rgba(255,255,255,0.9);"
                 placeholder="e.g., Electronics, Books, Clothing..." required :disabled="loading" />
        </div>
        <div class="mb-3">
          <label class="form-label fw-medium text-dark">Description</label>
          <textarea v-model="description" class="form-control" rows="3"
                    style="border: 2px solid #90caf9; background: rgba(255,255,255,0.9);"
                    placeholder="Tell us more about this category..." :disabled="loading"></textarea>
        </div>
        <button type="submit" class="btn btn-lg w-100 text-white fw-medium" 
                style="background: linear-gradient(90deg, #2196f3 0%, #03a9f4 100%); border: none;"
                :disabled="loading">
          <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
          {{ loading ? 'Adding...' : '➕ Add Category' }}
        </button>
      </form>
    </div>
  </div>
</template>
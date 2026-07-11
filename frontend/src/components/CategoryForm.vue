<script setup>
import { ref } from 'vue'
import { apiFetch } from '../api'

const emit = defineEmits(['category-added'])
const name = ref('')
const description = ref('')
const error = ref(null)
const loading = ref(false)

const submit = async () => {
  try {
    loading.value = true
    await apiFetch('/api/categories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: name.value,
        description: description.value
      })
    })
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
  <div class="card">
    <div class="card-header">
      <h5 class="mb-0 d-flex align-items-center" style="color: #fff;">
        <span class="me-2">✨</span> Add New Category
      </h5>
    </div>
    <div class="card-body p-4">
      <div v-if="error" class="alert alert-danger mb-3">{{ error }}</div>
      <form @submit.prevent="submit">
        <div class="mb-3">
          <label class="form-label">Name <span class="text-danger">*</span></label>
          <input
            v-model="name"
            class="form-input form-input-lg"
            placeholder="e.g., Electronics, Books, Clothing..."
            required
            :disabled="loading"
          />
        </div>
        <div class="mb-3">
          <label class="form-label">Description</label>
          <textarea
            v-model="description"
            class="form-input"
            rows="3"
            placeholder="Tell us more about this category..."
            :disabled="loading"
          ></textarea>
        </div>
        <button
          type="submit"
          class="btn btn-primary btn-lg w-100"
          :disabled="loading"
        >
          <span v-if="loading" class="spinner spinner-sm me-1"></span>
          {{ loading ? 'Adding...' : '➕ Add Category' }}
        </button>
      </form>
    </div>
  </div>
</template>
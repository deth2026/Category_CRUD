<script setup>
import { ref, onMounted } from 'vue'
import { apiFetch } from '../api'

const categories = ref([])
const loading = ref(true)
const error = ref(null)
const editingId = ref(null)
const editName = ref('')
const editDescription = ref('')
const editLoading = ref(false)

const fetchCategories = async () => {
  try {
    loading.value = true
    error.value = null
    categories.value = await apiFetch('/api/categories')
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}

onMounted(fetchCategories)

const deleteCategory = async (id) => {
  if (!confirm('Are you sure you want to delete this category?')) return
  try {
    await apiFetch(`/api/categories/${id}`, {
      method: 'DELETE'
    })
    await fetchCategories()
  } catch (e) {
    error.value = e.message
  }
}

const startEdit = (category) => {
  editingId.value = category.id
  editName.value = category.name
  editDescription.value = category.description || ''
}

const cancelEdit = () => {
  editingId.value = null
  editName.value = ''
  editDescription.value = ''
}

const updateCategory = async () => {
  try {
    editLoading.value = true
    await apiFetch(`/api/categories/${editingId.value}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: editName.value,
        description: editDescription.value
      })
    })
    cancelEdit()
    await fetchCategories()
  } catch (e) {
    error.value = e.message
  } finally {
    editLoading.value = false
  }
}
</script>

<template>
  <div class="card" style="background: linear-gradient(180deg, #e1f5fe 0%, #ffffff 100%);">
    <div class="card-header py-3" style="background: linear-gradient(90deg, #0288d1 0%, #03a9f4 100%);">
      <h5 class="mb-0 d-flex align-items-center" style="color: #fff;">
        <span class="me-2">📋</span> All Categories
        <span v-if="!loading && !error" class="badge bg-white ms-2">{{ categories.length }}</span>
      </h5>
    </div>
    <div class="card-body">
      <div v-if="loading" class="text-center py-5">
        <div class="spinner spinner-lg" style="color: #0dcaf0;" role="status">
          <span class="sr-only">Loading...</span>
        </div>
        <p class="mt-3 text-muted">Loading categories...</p>
      </div>
      <div v-else-if="error" class="alert alert-danger">{{ error }}</div>
      <div v-else-if="categories.length === 0" class="text-center py-5">
        <div class="empty-state-icon">📝</div>
        <h5 class="text-muted">No categories yet!</h5>
        <p class="text-muted">Add your first category using the form</p>
      </div>
      <div v-else class="row g-3">
        <div v-for="category in categories" :key="category.id" class="col-12">
          <div class="category-card">
            <div class="card-body">
              <div v-if="editingId !== category.id">
                <div class="d-flex justify-content-between align-items-start">
                  <div>
                    <h5 class="mb-2 fw-bold text-dark">{{ category.name }}</h5>
                    <p class="mb-2 text-muted" v-if="category.description">{{ category.description }}</p>
                  </div>
                  <div class="btn-group btn-group-sm">
                    <button @click="startEdit(category)" class="btn btn-outline-info" title="Edit">
                      ✏️
                    </button>
                    <button @click="deleteCategory(category.id)" class="btn btn-outline-danger" title="Delete">
                      🗑️
                    </button>
                  </div>
                </div>
              </div>
              <div v-else>
                <div class="mb-3">
                  <input v-model="editName" class="form-input form-input-lg mb-2" placeholder="Category name" />
                  <textarea v-model="editDescription" class="form-input" rows="2" placeholder="Description"></textarea>
                </div>
                <div class="d-flex gap-2">
                  <button @click="updateCategory" class="btn btn-info" :disabled="editLoading">
                    <span v-if="editLoading" class="spinner spinner-sm me-1"></span>
                    Save Changes
                  </button>
                  <button @click="cancelEdit" class="btn btn-outline-secondary">Cancel</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
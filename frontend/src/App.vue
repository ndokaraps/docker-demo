<template>
  <div class="app">
    <h1>Docker Demo — Todo List</h1>

    <div class="input-row">
      <input v-model="newItem" @keyup.enter="addItem" placeholder="Add a new item..." />
      <button @click="addItem">Add</button>
    </div>

    <p v-if="error" class="error">{{ error }}</p>

    <ul>
      <li v-for="item in items" :key="item.id">
        <span>{{ item.text }}</span>
        <button class="delete" @click="deleteItem(item.id)">✕</button>
      </li>
    </ul>

    <p v-if="items.length === 0" class="empty">No items yet. Add one above.</p>
  </div>
</template>

<script>
const API = import.meta.env.VITE_API_URL || '/api'

export default {
  data() {
    return {
      items: [],
      newItem: '',
      error: null,
    }
  },
  async mounted() {
    await this.fetchItems()
  },
  methods: {
    async fetchItems() {
      try {
        const res = await fetch(`${API}/items`)
        this.items = await res.json()
      } catch (e) {
        this.error = 'Could not connect to backend.'
      }
    },
    async addItem() {
      if (!this.newItem.trim()) return
      try {
        const res = await fetch(`${API}/items`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: this.newItem.trim() }),
        })
        const item = await res.json()
        this.items.unshift(item)
        this.newItem = ''
        this.error = null
      } catch (e) {
        this.error = 'Failed to add item.'
      }
    },
    async deleteItem(id) {
      try {
        await fetch(`${API}/items/${id}`, { method: 'DELETE' })
        this.items = this.items.filter((i) => i.id !== id)
      } catch (e) {
        this.error = 'Failed to delete item.'
      }
    },
  },
}
</script>

<style>
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: sans-serif;
  background: #f0f2f5;
  display: flex;
  justify-content: center;
  padding: 60px 20px;
}

.app {
  background: white;
  border-radius: 12px;
  padding: 40px;
  width: 100%;
  max-width: 520px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

h1 {
  font-size: 1.4rem;
  margin-bottom: 24px;
  color: #1a1a2e;
}

.input-row {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

input {
  flex: 1;
  padding: 10px 14px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 0.95rem;
  outline: none;
}

input:focus {
  border-color: #0db7ed;
}

button {
  padding: 10px 18px;
  background: #0db7ed;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.95rem;
}

button:hover {
  background: #0aa3d4;
}

ul {
  list-style: none;
}

li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid #f0f0f0;
}

button.delete {
  background: transparent;
  color: #aaa;
  padding: 4px 8px;
  font-size: 0.85rem;
}

button.delete:hover {
  color: #e74c3c;
  background: transparent;
}

.error {
  color: #e74c3c;
  margin-bottom: 12px;
  font-size: 0.9rem;
}
.empty {
  color: #aaa;
  text-align: center;
  margin-top: 20px;
  font-size: 0.9rem;
}
</style>

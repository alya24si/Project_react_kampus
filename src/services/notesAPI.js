import axios from 'axios'

const API_URL = "https://ixzmonrcjebubbznjoqn.supabase.co/rest/v1/notes"
const API_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml4em1vbnJjamVidWJiem5qb3FuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA5NDUxNjMsImV4cCI6MjA5NjUyMTE2M30.VWx6rCAwaFHcW3aB0VyGfM4by-oA1QSsf_ZBpZIz_pw"

const headers = {
    apikey: API_KEY,
    Authorization: `Bearer ${API_KEY}`,
    "Content-Type": "application/json",
}

export const notesAPI = {
    async fetchNotes() {
        const response = await axios.get(API_URL, { headers })
        return response.data
    },

    async createNote(data) {
        const response = await axios.post(API_URL, data, { headers })
        return response.data
    },

     async deleteNote(id) {
        await axios.delete(`${API_URL}?id=eq.${id}`, { headers })
    }

    
}
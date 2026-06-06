import { createSlice } from '@reduxjs/toolkit'
import toast from 'react-hot-toast'

function loadPastes() {
  if (typeof localStorage === 'undefined') return []
  const saved = localStorage.getItem('pastes')
  if (!saved) return []
  try {
    return JSON.parse(saved)
  } catch (error) {
    console.warn('Failed to parse saved pastes, resetting storage.', error)
    localStorage.removeItem('pastes')
    return []
  }
}

function savePastes(pastes) {
  localStorage.setItem('pastes', JSON.stringify(pastes))
}

const initialState = {
  pastes: loadPastes(),
}

export const pasteSlice = createSlice({
  name: 'pastes',
  initialState,
  reducers: {
    addToPastes: (state, action) => {
      const paste = action.payload
      state.pastes.push(paste)
      savePastes(state.pastes)
      toast('Paste Created successfully!')
    },
    updateToPastes: (state, action) => {
      const paste = action.payload;
      const index = state.pastes.findIndex(p => p._id === paste._id);
      if(index >=0){
        state.pastes[index] = paste;
        localStorage.setItem('pastes', JSON.stringify(state.pastes));
        toast('Paste Updated successfully!')
      }
    },

    resetAllPastes: (state, action) => {
      statwe.pastes = [];
      localStorage.removeItem('pastes', JSON.stringify(state.pastes));
    },
    removeFromPastes: (state, action) => {
      const pastes = action.payload;
      const index = state.pastes.findIndex(p => p._id === pastes._id);
      if(index >=0){
        state.pastes.splice(index, 1);
        localStorage.setItem('pastes', JSON.stringify(state.pastes));
        toast('Paste Deleted successfully!')
      }
    },
  },
})

// Action creators are generated for each case reducer function
export const { addToPastes, updateToPastes, resetAllPastes, removeFromPastes } = pasteSlice.actions

export default pasteSlice.reducer

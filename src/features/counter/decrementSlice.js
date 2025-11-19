import { createSlice } from '@reduxjs/toolkit'

export const decrementSlice = createSlice({
  name: 'decrement',

  initialState: {
    value: 0
  },

  reducers: {
    decrement: state => {
      state.value -= 1
    },
   
  }
})
export const { decrement } = decrementSlice.actions
export default decrementSlice.reducer
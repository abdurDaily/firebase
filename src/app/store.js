import { configureStore } from '@reduxjs/toolkit'
import  counterSlice  from '../features/counter/counterSlice'
import  decrementSlice  from '../features/counter/decrementSlice'

export default configureStore({
  reducer: {
    counter: counterSlice,
    decrement: decrementSlice
  }
})
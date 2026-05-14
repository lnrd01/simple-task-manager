import { createSlice } from '@reduxjs/toolkit';

const taskSlice = createSlice({
  name: 'tasks',
  initialState: [],
  reducers: {
    // Adds a new task with a unique timestamp ID
    addTask: (state, action) => {
      state.push({
        id: Date.now(),
        text: action.payload
      });
    },
    
    // Removes a task by filtering out the matching ID
    removeTask: (state, action) => {
      // Redux Toolkit allows you to return a new state or mutate it.
      // Filtering is a clean way to return the updated list.
      return state.filter(task => task.id !== action.payload);
    },
  },
});

// Export both actions so they can be used in your components
export const { addTask, removeTask } = taskSlice.actions;

export default taskSlice.reducer;
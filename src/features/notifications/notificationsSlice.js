import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  notifications: [],
};

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    addNotification(state, action) {
      const notification = {
        id: Date.now() + Math.random(),
        type: 'success', // success, error, info, warning
        message: '',
        duration: 3000,
        ...action.payload,
      };
      state.notifications.push(notification);
    },
    removeNotification(state, action) {
      state.notifications = state.notifications.filter(
        (notification) => notification.id !== action.payload
      );
    },
    clearAllNotifications(state) {
      state.notifications = [];
    },
  },
});

export const {
  addNotification,
  removeNotification,
  clearAllNotifications,
} = notificationsSlice.actions;

export default notificationsSlice.reducer;

export const selectNotifications = (state) => state.notifications.notifications;
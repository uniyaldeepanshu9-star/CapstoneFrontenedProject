import { createSlice } from '@reduxjs/toolkit'

const loadFromStorage = () => {
  try {
    const data = localStorage.getItem('wishlist')
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: {
    items: loadFromStorage(),
  },
  reducers: {
    toggleWishlist: (state, action) => {
      const exists = state.items.find(i => i.id === action.payload.id)
      if (exists) {
        state.items = state.items.filter(i => i.id !== action.payload.id)
      } else {
        state.items.push(action.payload)
      }
      localStorage.setItem('wishlist', JSON.stringify(state.items))
    },
    removeFromWishlist: (state, action) => {
      state.items = state.items.filter(i => i.id !== action.payload)
      localStorage.setItem('wishlist', JSON.stringify(state.items))
    },
  },
})

// Selectors
export const selectWishlistItems = (state) => state.wishlist.items
export const selectIsWishlisted = (id) => (state) =>
  state.wishlist.items.some(i => i.id === id)

export const { toggleWishlist, removeFromWishlist } = wishlistSlice.actions
export default wishlistSlice.reducer
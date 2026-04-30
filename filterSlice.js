import { createSlice } from '@reduxjs/toolkit'

const filterSlice = createSlice({
  name: 'filter',
  initialState: {
    searchQuery: '',
    category: 'all',
    sortBy: 'default',      // 'price-asc' | 'price-desc' | 'rating' | 'default'
    priceRange: [0, 1000],
  },
  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload
    },
    setCategory: (state, action) => {
      state.category = action.payload
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload
    },
    setPriceRange: (state, action) => {
      state.priceRange = action.payload
    },
    resetFilters: (state) => {
      state.searchQuery = ''
      state.category = 'all'
      state.sortBy = 'default'
      state.priceRange = [0, 1000]
    },
  },
})

export const selectFilters = (state) => state.filter

export const { setSearchQuery, setCategory, setSortBy, setPriceRange, resetFilters } =
  filterSlice.actions
export default filterSlice.reducer
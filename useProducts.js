import { useState, useEffect } from 'react'
import axios from 'axios'

const BASE_URL = 'https://fakestoreapi.com'

export const useProducts = (category = null) => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(null)

    const url =
      category && category !== 'all'
        ? `${BASE_URL}/products/category/${category}`
        : `${BASE_URL}/products`

    axios
      .get(url)
      .then((res) => setProducts(res.data))
      .catch(() => setError('Failed to load products. Please try again.'))
      .finally(() => setLoading(false))
  }, [category])

  return { products, loading, error }
}

export const useProduct = (id) => {
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!id) return
    setLoading(true)
    setError(null)

    axios
      .get(`${BASE_URL}/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch(() => setError('Product not found.'))
      .finally(() => setLoading(false))
  }, [id])

  return { product, loading, error }
}

export const useCategories = () => {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios
      .get(`${BASE_URL}/products/categories`)
      .then((res) => setCategories(['all', ...res.data]))
      .finally(() => setLoading(false))
  }, [])

  return { categories, loading }
}
import { useEffect, useState } from 'react'

import './App.css'
import SearchImageForm from './SearchForm/SearchImageForm'
import ImageModal from './ImageModal/ImageModal'
import { getImages  } from './image-api'

function App() {
  const [images, setImages] = useState([])
  const [query, setQuery] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [page, setPage] = useState(1)
  const [error, setError] = useState(false)

  useEffect(() => {
    async function fetchImages() {
      try {
        setIsLoading(true)
      
        const data = await getImages(query, page)
        if (page === 1) {
          setImages(data.results)
        } else {
          setImages(prev => [...prev, ...data.results])
        }
       
      } catch (error) {
        console.error('Error fetching images:', error)
        setError(true)
      }finally {
        setIsLoading(false)
      }
    }

    fetchImages()
  }, [query,page])

  const handleSubmit = async (searchQuery)=>{
    setQuery(searchQuery)
  }
const handleLoadMore = () => {
  setPage(page+1)
}


  
  return (
    <>
      <div className="container">
      <SearchImageForm submit={handleSubmit} />
      {isLoading && <p><b>Loading...</b></p>}
      {error&& <p><b>Error fetching images:</b></p>}
      <ImageModal images={images} />
        <button className='btn'onClick={handleLoadMore}>Load more...</button>
        </div>
    </>
  )
}

export default App

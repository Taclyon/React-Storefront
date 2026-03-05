import { useState, useEffect } from 'react'

const useFetch = (url) => {
  const [ loading, setLoading ] = useState(null)
  const [ error, setError ] = useState(null)
  const [ data, setData ] = useState([])

  useEffect(()=>{
  const controller = new AbortController();
    const fetchData =async ()=>{
      setLoading(true)
      setError(null)
      try{
          const response = await fetch(url)

          if(!response.ok){
            throw new Error(`HTTP Error: ${response.status}`);
          }
          const responseJson = await response.json()

          setData(responseJson)
      }catch(err){
        console.error(err.message)
        setError(err.message)
      }finally{
        setLoading(false)
      }
    }
   fetchData()
   return ()=> controller.abort()
  },[url])


  return { loading, data, error }
}

export default useFetch
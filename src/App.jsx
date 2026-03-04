import React from 'react'
import axios from 'axios'
import { useState } from 'react'
import { useEffect } from 'react'

const App = () => {
  const [userdata, setUserData] = useState([])
  const [index, setIndex] = useState(1)




  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`)

    setUserData(response.data)

  }
useEffect(function(){
getData()
}),[index]

  let printUserData = <h3 className='text-gray-400 text-xs absolute top-1/2 left-[40%] translate-x-1/2 translate-y-1/2'>Loading....</h3>
  if (userdata.length > 0) {
    printUserData = userdata.map(function (elem, idx) {
      return <div key={idx}>
        <a href={elem.url} target='_blank'>
        <div className='h-40 overflow-hidden w-44 bg-white rounded-xl'>
          <img className='h-full object-cover w-full   ' src={elem.download_url} alt="" />
        </div>
        <h2 className='font-bold text-lg'>{elem.author}</h2>
      </a>

      </div>
      
    })
  }
  return (
    <div className='bg-black p-4 text-white h-screen overflow-auto'>
      
      
      <div className='flex h-[83%] flex-wrap gap-2 p-4'>
        {printUserData}
      </div>
      <div className='flex justify-center items-center p-4  gap-3'>
      <button className='bg-amber-400 text-sm text-black cursor-pointer active:scale-95 rounded px-4 py-2'
      onClick={()=>{

if(index>1)
{
  setIndex(index-1)
 setUserData([])
}
  
      }}
      >prev
      </button>
      <button  className='bg-amber-400 text-sm text-black cursor-pointer active:scale-95 rounded px-4 py-2'
      onClick={()=>{
setIndex(index+1)
 setUserData([])

        
      }}
      >Next
      </button>
      
      </div>
    </div>
  )
}

export default App
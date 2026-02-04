import React, { useState } from 'react'

const App = () => {
  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  
  const [task, setTask] = useState([])

  const submitHandler = (e) => {
    e.preventDefault();

    const copyTask =[...task]
    copyTask.push({title, details})
    console.log(copyTask)
    setTask(copyTask)
    setTitle('')
    setDetails('')
  }

  const deleteNote=(idx)=>{
    const copyTask =[...task];
    console.log(idx);

    copyTask.splice(idx,1)
    setTask(copyTask)
  }


  return (
    <div className='h-screen lg:flex  bg-black text-white'>

      <form onSubmit={(e) => {
        submitHandler(e)
      }}

        className='flex gap-4 items-start lg:w-1/2   p-10 flex-col '>
       
        <h1 className='text-4xl font-bold'>Add Notes</h1>

        {/* Pehla input for heading  */}
        <input type='text'
          placeholder='Enter Task Heading'
          className='px-5 font-medium w-full outline-none py-2 rounded border-2'
          value={title}
          onChange={(e)=>{
            setTitle(e.target.value)
          }}
       />

        {/* Detailed wala input */}
        <textarea
          type='text'
          className='px-5 font-medium w-full outline-none items-start flex-row py-2 h-32 rounded border-2'
          placeholder='Enter Notes Heading'
          value={details}
           onChange={(e)=>{
            setDetails(e.target.value)
           }}
        />

        <button className='bg-white active:bg-gray-500 font-medium w-full outline-none text-black px-5 py-2'>Add Notes</button>
      </form>

      <div className=' lg:w-1/2 lg:border-l-2 p-10'>

        <h1 className='text-4xl font-bold '>Recent Notes</h1>

        <div className='flex mt-5 h-[90%] items-start justify-start overflow-auto flex-wrap gap-5'>
           {task.map(function(elem, idx){
            return <div key={idx} className="flex justify-between pb-5 flex-col items-start  relative h-52 w-40 p-4 text-black  rounded-xl bg-yellow-200">
                <div>
            <h3 className='leading-tight text-xl font-bold'>{elem.title}</h3>
            <p className='mt-2 leading-tight font-medium text-gray-600'>{elem.details}</p>
         </div>
         <button onClick={()=>{
          deleteNote(idx)
         }} className='w-full text-xs rounded cursor-pointer active:scale-95  bg-red-500 py-1 text-white'>Delete </button>
              </div>
           })}

        </div>
      </div>
    </div>
  )
}

export default App
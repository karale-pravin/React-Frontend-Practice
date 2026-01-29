import React, { useState } from 'react'

const App = () => {
  const [title, settitle] = useState('')
  const [details, setdetails] = useState('')
  const [task, settask] = useState([])

  
  //****** add notes ******  //
  const submitHandler = (e) => {
    e.preventDefault();
    const newTask = [...task,];
    newTask.push({ title, details })
    settask(newTask)
    // console.log(newTask);

    settitle('')
    setdetails('')
  }


  //***** delete note *****//
  const deleteNote=(index)=>{
    const newTask=[...task];
    // console.log(index);
    
    newTask.splice(index,1)
    settask(newTask)
    console.log(newTask);
  }




  return (
    <div className='h-screen lg:flex text-white'>
      <form className='flex  bg-black lg:w-1/2 p-10 flex-col gap-4' onSubmit={(e) => { submitHandler(e) }}>
        <input type="text"
          value={title}
          placeholder='enter your heading'
          className='py-2 px-3 border-2 outline-none rounded '
          onChange={(e) => {
            settitle(e.target.value)
          }}
        />
        <textarea type="text"
          value={details}
          placeholder='enter your details'
          className='py-2 px-3 border-2 h-20 outline-none rounded '
          onChange={(e) => setdetails(e.target.value)}
        />
        <button className='bg-white active:scale-98  text-black px-5 py-2 rounded '>Add Note</button>
      </form>
      <div className='h-screen lg:w-1/2 p-5 bg-black'>
        <h1 className='font-bold text-4xl '>Your Note</h1>
        <div className='flex flex-wrap justify-start items-start gap-5 mt-5 h-[90%] overflow-auto'>
          {task.map((ele, index) => (
            <div key={index}
              className='flex h-50 w-35 rounded-xl px-2 py-2 bg-white text-black justify-between  flex-col'>
              <h3 className=' text-xg font-bold'>{ele.title}</h3>
              <p className='text-sm text-gray-500'>{ele.details}</p>
              <button 
              onClick={()=>{deleteNote(index)}}
              className='w-full cursor-pointer active:scale-95 bg-red-500 text-white  py-3 mb-2 text-xs rounded font-bold'>
                delete
                </button>
              
            </div>
          ))}

        </div>
      </div>
    </div>
  )
}

export default App
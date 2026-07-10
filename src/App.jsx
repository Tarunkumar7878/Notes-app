import React, { useState } from 'react'

const App = () => {
   const [ title , settitle]= useState('')
  const[details, setdetails]=useState('')
    const [note ,setnotes]=useState([])
   const DeleteNode=(index)=>{
   const upnotes=note.filter( (elem,i)=>
  {
    return i !==index
  })
  setnotes(upnotes)
   }
  const SubmitHandler=(e)=>{
     e.preventDefault()
     
      const newNote={
        title: title,
        details:details
      }

   
   setnotes([...note, newNote])
   console.log(newNote);
    
    settitle('');
    setdetails('');

  }
  return (
    <div className='h-screen lg:flex bg-black text-white'>
                  

      <form onSubmit={(e)=>{ SubmitHandler(e)}} action="" className="   text-white flex lg:w-1/2  flex-col gap-5 p-10  ">
                  <h1 className=' font-bold text-3xl text-white'> Add Notes</h1>
          <input type="text"  className='  border-2 rounded outline-none  px-5 py-2'placeholder='enter heading' 
          value={title}
          onChange={(e)=>{ settitle(e.target.value)}
        }
            />




           <textarea
            className='  outline-none  h-20 border-2 rounded px-5 py-2' placeholder=' enter details' name="" id=""
              value={details}
               onChange={(e)=>setdetails(e.target.value)} >

                </textarea>

           <button className=' outline-none bg-white px-5 py2 text-black '> Add notes </button>

      </form>
     
     <div className="containe lg:border-l overflow-auto scrollbar-hide lg:w-1/2  p-10 bg-gray-500">
            <h1 className=' font-bold text-3xl text-white'> Your Notes</h1>
       <div className="cards h-full overflow-auto scrollbar-hide flex flex-wrap mt-10 gap-8">

        {note.map((elem, index)=>{

          return  <div
  key={index}
  className="w-60 min-h-24 rounded-xl bg-yellow-200 p-4 shadow-lg flex flex-col justify-between hover:scale-105 duration-200"
>
       <div>
       <h1 className="text-xl font-bold text-black">
         {elem.title}
        </h1>

        <p className="text-gray-700 mt-2">
        {elem.details}
         </p>
       </div>

     <button onClick={()=> DeleteNode(index)} className="mt-4 rounded bg-red-500 py-2 text-white hover:bg-red-600">
          Delete
     </button>
</div>

        })} 
         
          
       </div>
     </div>
    </div>
  )
}

export default App

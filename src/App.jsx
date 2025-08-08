import React, { useState } from 'react'

function App() {

  const[count,setCount]=useState(0)
  return (
    <>
    <section>
      <div className="row col-5 mt-3 m-auto">

        <div className="card">
          <div className="card-header">
            <h3>Counter Application</h3>
          </div>
          <div className="card-body">
            count :-{count}
          </div>
          <div className="card-footer">
            <button className='btn btn-info me-2' onClick={()=>setCount(count+1)}>INC</button> 

            <button className='btn btn-info'>Dec</button>
          </div>
        </div>
      </div>
    </section> 
    </>
  )
}

export default App

import React from 'react'

const TodoList = ({todos,deleteHandler}) => {
  return (
    <div>
      {todos.map((task,index)=>
            <div key={index}>
                <h5>{task}  &nbsp; &nbsp; <button onClick={()=>deleteHandler(index)}>Delete</button></h5>
            </div>
      )}
    </div>
  )
}

export default TodoList

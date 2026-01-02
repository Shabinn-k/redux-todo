import React, { useState } from 'react'
import { add, edit } from './redux/todoSlice'
import { useDispatch, useSelector } from 'react-redux'

function TodoList() {
    const dispatch=useDispatch()
    const items=useSelector(state=>state.todo.items)
    const [text,setText]=useState("")
    const [editId,setEditId]=useState(null)

    const addOrEdit=()=>{
        if(!text.trim()) return;
        if(editId){
            dispatch(edit({id:editId,newText:text}))
            setEditId(null)
        }else{
            dispatch(add(text))
        }
        setText("")
    }

  return (
    <div>
        <h1>TO DO APP</h1>
        <input type="text" value={text} placeholder='Enter something..'
        onChange={(e)=>setText(e.target.value)} />
        <button onClick={addOrEdit}>{editId?"EDIT":"ADD"}</button>
        <ul>
            {items.map(todo=>(
                <li key={todo.id}>
                    <h4>{todo.text}</h4>&nbsp;&nbsp;
                    <button onClick={()=>{setEditId(todo.id);setText(todo.text)}}>edit</button>
                </li>
            ))}
        </ul>
    </div>
  )
}

export default TodoList
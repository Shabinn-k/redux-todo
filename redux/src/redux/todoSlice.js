import {createSlice} from "@reduxjs/toolkit"

const todoSlice=createSlice({
    name:"todo",
    initialState:{
        items:[]
    },
    reducers:{
        add:(state,action)=>{
            state.items.push({
                id:Date.now(),
                text:action.payload
            })
        },
        edit:(state,action)=>{
            const {id,newText}=action.payload
            const todo=state.items.find(todo=>todo.id===id)
            if(todo){
                todo.text=newText
            }
        }
    }
})
export const {add,edit}=todoSlice.actions
export default todoSlice.reducer
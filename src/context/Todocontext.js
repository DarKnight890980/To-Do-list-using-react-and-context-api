import React from "react";
import {createContext,useContext} from "react";

export const Todocontext = createContext({
    todos:[
        {
            id:1,
            todo:"Todo msg",
            completed:false,
        }
    ],
    addTodo:(todo)=>{},
    updateTodo:(id,todo)=>{},
    deleteTodo:(id)=>{},
    togglecompleted:(id)=>{},
});
export const useTodo = () => useContext(Todocontext);

export const Todoprovider = Todocontext.Provider;
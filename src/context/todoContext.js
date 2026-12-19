import { createContext , useContext } from "react";

export const todoContext = createContext(
    {
        todos : [ 
            {
                id : 1 ,
                todo : "msg" , 
                completed : false
            }
        ],
        addTodo : (todo) => {},
        updateTodo: ( id , todo ) => {},
        deleteTodo : ( id ) => {} ,
        markComplete : ( id ) => {},
    });

    export const useTodo = () => (
        useContext(todoContext));
    export const TodoProvider = todoContext.Provider;
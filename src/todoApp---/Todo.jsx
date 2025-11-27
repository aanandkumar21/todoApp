import { useState } from "react"
import { TodoDate } from "./TodoDate"
import { TodoForm } from "./TodoForm"
import { TodoList } from "./TodoList"

export const Todo = () => {

    const [task, setTask] = useState([]);

    const onHandleFormSubmit = (inputValue) => {
        // console.log(value);
        if (!inputValue) return; // for blank input value 
        if (task.includes(inputValue)) return; // for no dupicate value 

        setTask((prev) => [...prev, inputValue]);
    }

    const handleDeleteTodo = (data) => {

        // console.log(task);  

        // const updatedValue = task.filter((currElem) => {
        //     return currElem === data; // match value return
        //     return currElem === data; // match value not return
        // });

        // single line of code
        const updatedValue = task.filter((currElem) => currElem !== data); // match value not return

        setTask(updatedValue);
    };

    const handleClearAll = () => {
        setTask([])
    }

    return (
        <div className="mainDiv">
            <section className="todo-container">
                <header>
                    <h1>Todo List...</h1>
                    <TodoDate />
                </header>
                <TodoForm onAddTodo={onHandleFormSubmit} />
                <section className="itemsList">
                    <ul>
                        {task.map((curElem, index) => {
                            return <TodoList key={index} data={curElem} onHandleDeleteBtn={handleDeleteTodo} />
                        })}

                    </ul>
                </section>
                <section>
                    <button className="clearBtn" onClick={handleClearAll}>Clear All</button>
                </section>
            </section>
        </div>
    )
}
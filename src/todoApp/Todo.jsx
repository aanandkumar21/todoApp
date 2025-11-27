import { useState } from "react"
import { TodoDate } from "./TodoDate"
import { TodoForm } from "./TodoForm"
import { TodoList } from "./TodoList"
import { getLocalStorageData, setLocalStorageData } from "./TodoLocalStorage"

export const Todo = () => {

    // 1111
    // const todoKey = "myLocalTodo";
    // const todoLocalStorageData = () => {
    //     const rowTodo = localStorage.getItem(todoKey);
    //     if (!rowTodo) return [];
    //     return JSON.parse(rowTodo);
    // }
    // 2222 create compnent

    const [task, setTask] = useState(() => getLocalStorageData());

    // const [task, setTask] = useState(()=>{
    //     const rowTodo = localStorage.getItem(todoKey);
    //     if(!rowTodo) return [];
    //     return JSON.parse(rowTodo);
    // });

    const onHandleFormSubmit = (inputValue) => {
        const { id, content, checked } = inputValue;
        // console.log(id, content, checked);

        // console.log(value);
        // 1111 to check if the input box is empty or not
        if (!content) return; // for blank input value 

        // 22222 to check if the value are existing or not
        // if (task.includes(inputValue)) return; // for no dupicate value 

        const ifTotoContentMatch = task.find((currTask) => currTask.content === content);
        if (ifTotoContentMatch) return

        setTask((prev) => [...prev, { id, content, checked }]);
    }

    // to set the data in Local storage
    // localStorage.setItem(todoKey, JSON.stringify(task));
    setLocalStorageData(task)

    const handleDeleteTodo = (data) => {

        // console.log(task);  

        // const updatedValue = task.filter((currElem) => {
        //     return currElem === data; // match value return
        //     return currElem === data; // match value not return
        // });

        // single line of code
        const updatedTask = task.filter((currElem) => currElem.content !== data); // match value not return

        setTask(updatedTask);
    };

    const handleCheckBtn = (content) => {
        const updatedTask = task.map((currElem) => {
            if (currElem.content === content) {
                return { ...currElem, checked: !currElem.checked }
            } else {
                return currElem
            }
        });
        setTask(updatedTask);
    }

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
                        {task.map((curElem) => {
                            return <TodoList key={curElem.id} checked={curElem.checked} data={curElem.content} onHandleDeleteBtn={handleDeleteTodo} onHandleChecked={handleCheckBtn} />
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
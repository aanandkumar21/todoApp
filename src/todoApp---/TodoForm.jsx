import { useState } from "react"

export const TodoForm = ({ onAddTodo }) => {
    const [inputValue, setInputValue] = useState("");

    const handleInputChange = (userValue) => {
        setInputValue(userValue);
    };
    const handleFormSubmit = (e) => {
        e.preventDefault();
        onAddTodo(inputValue);
        setInputValue("");
    };

    return (
        <section className="form">
            <form onSubmit={handleFormSubmit}>
                <div className="todoInput">
                    <input
                        type="text"
                        className="todo-input"
                        autoComplete="off"
                        value={inputValue}
                        onChange={(event) => handleInputChange(event.target.value)}
                    />
                    <button type="submit" className="todo-btn">Add Task</button>
                </div>
            </form>
        </section>
    )
}
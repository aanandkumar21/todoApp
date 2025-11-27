const todoKey = "myLocalTodo";
export const getLocalStorageData = () => {
    const rowTodo = localStorage.getItem(todoKey);
    if (!rowTodo) return [];
    return JSON.parse(rowTodo);
}

export const setLocalStorageData = (task) => {
    localStorage.setItem(todoKey, JSON.stringify(task))
}




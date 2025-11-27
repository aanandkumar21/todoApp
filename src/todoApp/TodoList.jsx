import { MdCheck, MdDeleteForever } from "react-icons/md";

export const TodoList = ({ data, checked, onHandleDeleteBtn, onHandleChecked }) => {
    return (
        <li>
            <span className={checked ? "checked" : ""}>{data}</span>
            <span>
                <button className="btn-check" onClick={()=> onHandleChecked(data)}><MdCheck /></button>
                <button className="btn-delete" onClick={() => onHandleDeleteBtn(data)}><MdDeleteForever /></button>
            </span>
        </li>
    )
}

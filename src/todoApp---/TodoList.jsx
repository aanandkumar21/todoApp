import { MdCheck, MdDeleteForever } from "react-icons/md";

export const TodoList = ({ data, onHandleDeleteBtn }) => {
    return (
        <li>
            <span>{data}</span>
            <span>
                <button className="btn-check"><MdCheck /></button>
                <button className="btn-delete" onClick={() => onHandleDeleteBtn(data)}><MdDeleteForever /></button>
            </span>
        </li>
    )
}

import type { ToDo } from "../scripts/types";
import edit from "../images/edit.svg";
import trash from "../images/trash.svg";
import { useState, type FC } from "react";

interface IToDoProps  {
    props:ToDo;
    onDelete:(id:number) => void;
    onEdit:(toDo:ToDo) => void;
}

const Note:FC<IToDoProps> = ({props,onDelete,onEdit}) => {
    const [hovered,setHovered] = useState<boolean>(false);
    
    function handleDelete(){
        onDelete(props.id)
    }

    function handleEdit(){
        onEdit(props)
    }

    return (
        <div 
            className="note"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            <input type="checkbox" name="" id={props.id.toString()} />
            <h3>{props.title}</h3>
            {hovered && 
            <div className="note__btns" >
                <img 
                    src={edit} 
                    alt="edit" 
                    onClick={handleEdit}
                />
                <img 
                    src={trash} 
                    alt="trash" 
                    onClick={handleDelete}
                />
            </div>
            } 
        </div>
    )
}

export default Note;
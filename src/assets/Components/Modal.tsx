import { useEffect, useState, type Dispatch, type FC, type SetStateAction } from "react";
import type { ToDo } from "../scripts/types";

interface IModalProps{
    setModal: Dispatch<SetStateAction<boolean>>;
    setToDoList:Dispatch<SetStateAction<ToDo[]>>;
    toDoList: ToDo[];
    editToDo?:ToDo | null
}

const Modal:FC<IModalProps> = ({setModal,setToDoList,toDoList,editToDo}) => {
    const [text,setText] = useState<string>("");

    useEffect(()=>{
        editToDo ? setText(editToDo.title)
        : setText("")
    },[editToDo])

    function addNote() {
        setToDoList(()=>{
            return [...toDoList,{
                id:toDoList.length+1,
                title:text.trim(),
                finished:false
            }]
        })
        setText("")
        setModal(false)   
    }

    function editNote() {
        setToDoList(prev => 
            prev.map(todo => 
                todo.id === editToDo?.id 
                ? {...todo, title:text.trim()}
                : todo
            )
        )
        setText("")
        setModal(false)
    }

    function handleSubmit(){
        if(editToDo){
            editNote()
        }else{
            addNote()
        }
    }

    return (
        <div className="modal">
          <div className="modal__content">
            <h1>NEW NOTE</h1>
            <input 
                type="text" 
                placeholder="Input your note..." 
                onChange={(e) => setText(e.target.value)}
                value={text}
            />
            <div className="modal__btns">
                <button onClick={() => setModal(false)}>CANCEL</button>
                <button onClick={handleSubmit}>APPLY</button>
            </div>
          </div>
        </div>
    )
}

export default Modal;
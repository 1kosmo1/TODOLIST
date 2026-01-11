import Note from "./Note";
import type { FC } from "react";
import type { ToDo } from "../scripts/types";

interface INotesProps{
    toDoList:ToDo[],
    search:string,
    onDeleteNote:(id:number) => void,
    onEditNote:(toDo:ToDo) => void,
}

const Notes:FC<INotesProps> = ({toDoList,search,onDeleteNote,onEditNote}) => {
    const filteredList = search.trim() 
    ? toDoList.filter(toDo => toDo.title.toLowerCase().includes(search.toLowerCase()))
    : toDoList

    return (
        <div className="notes">
            {
                filteredList.map((toDo:ToDo) => {
                    return <Note 
                                key={toDo.id} 
                                props = {toDo}
                                onDelete={onDeleteNote}
                                onEdit={onEditNote}
                            />
                })
            }
        </div>
    )
}

export default Notes;
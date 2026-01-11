import { useState, type FC } from "react";
import "./assets/app.scss";
import plus from "./assets/images/plus.svg";
import Notes from "./assets/Components/Notes";
import Modal from "./assets/Components/Modal";
import Filters from "./assets/Components/Filters";
import type { ToDo } from "./assets/scripts/types";
import { data } from "./assets/scripts/data";


const App:FC = () => {
  const [modal,setModal] = useState<boolean>(false);
  const [toDoList,setToDoList] = useState<ToDo[]>(data);
  const [search,setSearch] = useState<string>("");
  const [toDo,editToDo] = useState<ToDo | null>(null);

  function deleteNote(id:number):void {
    setToDoList(prev => prev.filter(note => note.id !== id))
  }

  function openAddModal(){
    editToDo(null)
    setModal(true)
  }

  function openEditModal(note:ToDo) {
    editToDo(note)
    setModal(true)
  }

  return (
    <div className="wrapper">
      <div className="container">
        <h1>TODO LIST</h1>
        <div className="content">
          <Filters 
            setSearch={setSearch}
          />
        </div>
        <Notes 
          toDoList={toDoList} 
          search={search}
          onDeleteNote={deleteNote}
          onEditNote={openEditModal}
        />
        <button className="add__btn" onClick={openAddModal}>
          <img src={plus} alt="" />
        </button>
      </div>
      
      {modal && <Modal 
                  setModal={setModal} 
                  setToDoList={setToDoList}
                  toDoList = {toDoList}
                  editToDo={toDo}
                />
      }
      
    </div>
  )
}

export default App;
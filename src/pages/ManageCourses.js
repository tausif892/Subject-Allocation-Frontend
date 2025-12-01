import { useState } from "react";
import { addCourse,toggleCourse } from "../api/auth";

export default function ManageCourses(){
  const [name,setName] = useState("");
  const [program,setProgram] = useState(1);
  const [sem,setSem] = useState(5);
  const [units,setUnits] = useState(4);

  const add=async()=>{ await addCourse({name,program_id:program,sem,units}); alert("Added"); };
  const disable=async()=>{ await toggleCourse(prompt("Course ID?")); };

  return (
    <div>
      <h2>Add Course</h2>
      <input placeholder="Name" onChange={e=>setName(e.target.value)}/>
      <input placeholder="Program ID" onChange={e=>setProgram(e.target.value)}/>
      <input placeholder="Sem" onChange={e=>setSem(e.target.value)}/>
      <input placeholder="Units" onChange={e=>setUnits(e.target.value)}/>
      <button onClick={add}>Add</button>
      <hr/>
      <button onClick={disable}>Toggle Course Status</button>
    </div>
  );
}

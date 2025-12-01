import { useState } from "react";
import { saveChoices } from "../api/auth";

export default function FacultyChoices() {
  const [choice,setChoice] = useState(1);
  const [courses,setCourses] = useState("");

  const submit = async () => {
    const courseArray = courses.split(",").map(x=>Number(x.trim()));
    await saveChoices(choice,courseArray);
    alert("Saved!");
  };

  return (
    <div style={{padding:20}}>
      <h2>Enter Preference Choice</h2>
      <input type="number" onChange={e=>setChoice(e.target.value)} placeholder="Choice number"/>
      <input onChange={e=>setCourses(e.target.value)} placeholder="Comma separated offering IDs"/>
      <button onClick={submit}>Save</button>
    </div>
  );
}

import { useEffect,useState } from "react";
import { fetchAllotment } from "../api/auth";

export default function ViewAllotments(){
  const [data,setData] = useState([]);

  useEffect(()=>{ fetchAllotment().then(res=>setData(res.data)); },[]);

  return (
    <div>
      <h2>Your Allotted Courses</h2>
      <ul>
        {data.map((x,i)=><li key={i}>{x.course_name} — {x.assignment_type}</li>)}
      </ul>
    </div>
  );
}

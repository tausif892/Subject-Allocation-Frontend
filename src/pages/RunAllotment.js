import { runAllotment } from "../api/auth";

export default function RunAllotment(){
  return(
    <div>
      <h2>Auto Allocate Courses</h2>
      <button onClick={async()=>{await runAllotment(); alert("Allotment Complete!");}}>
        Run Now
      </button>
    </div>
  );
}

import { Link } from "react-router-dom";

export default function FacultyDashboard() {
  return (
    <div style={{padding:20}}>
      <h1>Faculty Dashboard</h1>
      <Link to="/faculty/choices">Submit Course Preferences</Link><br/>
      <Link to="/faculty/allotments">View Allotment Result</Link>
    </div>
  );
}

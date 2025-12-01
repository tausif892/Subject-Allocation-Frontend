import { Link } from "react-router-dom";

export default function AdminDashboard() {
  return(
    <div style={{padding:20}}>
      <h1>Admin Panel</h1>
      <Link to="/admin/courses">Manage Courses</Link><br/>
      <Link to="/admin/run">Run Allotment Engine</Link><br/>
      <Link to="/admin/allotments">View Final Allotments</Link>
    </div>
  );
}

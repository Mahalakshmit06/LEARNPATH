import "./StudentDashboard.css";

import DashboardSidebar from "../../components/dashboard/DashboardSidebar/DashboardSidebar";
import DashboardHeader from "../../components/dashboard/DashboardHeader/DashboardHeader";
import DashboardStats from "../../components/dashboard/DashboardStats/DashboardStats";
import ContinueLearning from "../../components/dashboard/ContinueLearning/ContinueLearning";
import MyCourses from "../../components/dashboard/MyCourses/MyCourses";
import RecentActivity from "../../components/dashboard/RecentActivity/RecentActivity";
import UpcomingDeadlines from "../../components/dashboard/UpcomingDeadlines/UpcomingDeadlines";

function StudentDashboard() {

return (

<div className="dashboard">

<DashboardSidebar/>

<div className="dashboard-content">

<DashboardHeader/>

<DashboardStats/>

<ContinueLearning/>

<MyCourses/>

<div className="dashboard-bottom">

<RecentActivity/>

<UpcomingDeadlines/>

</div>

</div>

</div>

);

}

export default StudentDashboard;
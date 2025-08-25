import { useState, useEffect, useRef } from "react";
import { useCollection } from "../../hooks/useCollection";
import html2canvas from "html2canvas";
import "./Reports.css";

const Reports = () => {
  const { documents: projects } = useCollection('projects');
  const [todayProjects, setTodayProjects] = useState([]);
  const [weeklyProjects, setWeeklyProjects] = useState([]);
  const [monthlyProjects, setMonthlyProjects] = useState([]);
  const reportRef = useRef(null);

  useEffect(() => {
    if (projects) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      
      const monthAgo = new Date();
      monthAgo.setMonth(monthAgo.getMonth() - 1);
      
      const todayFiltered = projects.filter(project => {
        const projectDate = project.createdAt.toDate();
        projectDate.setHours(0, 0, 0, 0);
        return projectDate.getTime() === today.getTime();
      });
      
      const weeklyFiltered = projects.filter(project => {
        const projectDate = project.createdAt.toDate();
        return projectDate >= weekAgo;
      });
      
      const monthlyFiltered = projects.filter(project => {
        const projectDate = project.createdAt.toDate();
        return projectDate >= monthAgo;
      });
      
      setTodayProjects(todayFiltered);
      setWeeklyProjects(weeklyFiltered);
      setMonthlyProjects(monthlyFiltered);
    }
  }, [projects]);

  const downloadAsPNG = async () => {
    if (reportRef.current) {
      try {
        const canvas = await html2canvas(reportRef.current, {
          scale: 2,
          useCORS: true,
          allowTaint: true
        });
        
        const link = document.createElement('a');
        link.download = `project-report-${new Date().toISOString().split('T')[0]}.png`;
        link.href = canvas.toDataURL();
        link.click();
      } catch (error) {
        console.error('Error generating PNG:', error);
      }
    }
  };

  const getTotalComments = (projectList) => {
    return projectList.reduce((total, project) => {
      return total + (project.comments ? project.comments.length : 0);
    }, 0);
  };

  return (
    <div className="reports-container">
      <div className="reports-header">
        <h1>Project Reports</h1>
        <button onClick={downloadAsPNG} className="download-btn">
          📥 Download as PNG
        </button>
      </div>

      <div className="reports-content" ref={reportRef}>
        <div className="report-section">
          <h2>Today's Activity</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <h3>Projects Created</h3>
              <div className="stat-number">{todayProjects.length}</div>
            </div>
            <div className="stat-card">
              <h3>Comments Added</h3>
              <div className="stat-number">{getTotalComments(todayProjects)}</div>
            </div>
          </div>
          
          <div className="projects-list">
            <h3>Today's Projects</h3>
            {todayProjects.map(project => (
              <div key={project.id} className="project-item">
                <span className="project-name">{project.name}</span>
                <span className="project-creator">by {project.createdBy.displayName}</span>
                <span className="comment-count">
                  {project.comments ? project.comments.length : 0} comments
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="report-section">
          <h2>Weekly Summary</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <h3>Projects Created</h3>
              <div className="stat-number">{weeklyProjects.length}</div>
            </div>
            <div className="stat-card">
              <h3>Comments Added</h3>
              <div className="stat-number">{getTotalComments(weeklyProjects)}</div>
            </div>
          </div>
        </div>

        <div className="report-section">
          <h2>Monthly Summary</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <h3>Projects Created</h3>
              <div className="stat-number">{monthlyProjects.length}</div>
            </div>
            <div className="stat-card">
              <h3>Comments Added</h3>
              <div className="stat-number">{getTotalComments(monthlyProjects)}</div>
            </div>
          </div>
        </div>

        <div className="report-section">
          <h2>Recent Comments</h2>
          <div className="comments-list">
            {projects && projects
              .filter(project => project.comments && project.comments.length > 0)
              .flatMap(project => 
                project.comments.map(comment => ({
                  ...comment,
                  projectName: project.name
                }))
              )
              .sort((a, b) => b.createdAt.toDate() - a.createdAt.toDate())
              .slice(0, 10)
              .map((comment, index) => (
                <div key={comment.id} className="comment-item">
                  <span className="comment-author">{comment.displayName}</span>
                  <span className="comment-project">on {comment.projectName}</span>
                  <span className="comment-content">{comment.content}</span>
                  <span className="comment-date">
                    {comment.createdAt.toDate().toLocaleDateString()}
                  </span>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;




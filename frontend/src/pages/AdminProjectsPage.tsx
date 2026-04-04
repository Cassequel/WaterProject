import { useEffect, useState } from "react";
import type { Project } from "../types/Project";
import { fetchProjects } from "../api/ProjectsApi";
import NewProjectForm from "../components/NewProjectForm";
import Pagination from "../components/Pagination";
import EditProjectForm from "../components/EditProjectForm";
import { deleteProject } from "../api/ProjectsApi";

function AdminProjectsPage() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [pageSize, setPageSize] = useState<number>(10);
    const [pageNum, setPageNum] = useState<number>(1);
    const [totalPages, setTotalPages] = useState<number>(0);
    const [showform, setShowForm] = useState<boolean>(false);
    const [editingProject, setEditingProject] = useState<Project | null>(null);



    useEffect(() => {
        const loadProjects = async () => {
            try {
                const data = await fetchProjects(pageSize, pageNum, []);
                setProjects(data.projects);
                setTotalPages(Math.ceil(data.totalNumProjects / 10));
            }
            catch (error) {
                setError((error as Error).message);
            }
            finally {
                setLoading(false);
            }
        };
        loadProjects();  
    }, [pageSize, pageNum]);
    
    const handleDelete = async (projectId: number) => {
        const confirmation = window.confirm('Are you sure you want to delete this project?');
        if (!confirmation) return;

        try {
            await deleteProject(projectId);
            setProjects(projects.filter((p) => p.projectId !== projectId))
        }
        catch (error) {
            alert('Failed to delete project. Please try again.')
        }
    }

    if  (loading) {
        return <div>Loading projects...</div>;
    }
    if (error) {
        return <div className='alert alert-danger'>Error: {error}</div>;
    } 

    return (
        <div className="container mt-4">
            <h1>Admin Projects</h1>

            {!showform && (
                <button className="btn btn-primary" onClick={() => setShowForm(true)}>
                    Add New Project
                </button>
            )}

            {showform && (
                <NewProjectForm
                 onSuccess={() => {
                    setShowForm(false);
                    fetchProjects(pageSize, pageNum, []).then((data) =>
                        setProjects(data.projects)
                    );
                }}
                onCancel={() => setShowForm(false)}
                />
            )}

            {editingProject && (
                <EditProjectForm project = {editingProject} onSuccess={() =>{
                    setEditingProject(null);
                    fetchProjects(pageSize, pageNum, []).then((data) => setProjects(data.projects));
                }}
                onCancel = {() => setEditingProject(null)}
                /> 
            )}  

            <table className="table table-bordered table-striped">
                <thead className="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Type</th>
                        <th>Regional Program</th>
                        <th>Impact</th>
                        <th>Phase</th>
                        <th>Functionality Status</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {projects.map((p) => (
                        <tr key={p.projectId}>
                            <td>{p.projectId}</td>
                            <td>{p.projectName}</td>
                            <td>{p.projectType}</td>
                            <td>{p.projectRegionalProgram}</td>
                            <td>{p.projectImpact}</td>
                            <td>{p.projectPhase}</td>
                            <td>{p.projectFunctionalityStatus}</td>
                            <td>
                                <button className="btn btn-primary w-100" onClick={() => setEditingProject(p)}>Edit</button>
                                <button className="btn btn-danger w-100" onClick={() => handleDelete(p.projectId)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <Pagination
                currentPage={pageNum}
                totalPages={totalPages}
                pageSize={pageSize}
                onPageChange={(newPage) => setPageNum(newPage)}
                onPageSizeChange={(newPageSize) => setPageSize(newPageSize)}
            />
        </div>
    );
}

export default AdminProjectsPage;
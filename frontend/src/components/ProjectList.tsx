import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Project } from '../types/Project';
import { fetchProjects } from '../api/ProjectsApi';
import Pagination from './Pagination';

function ProjectList({selectedCategories}: {selectedCategories: string[]}) {
    const navigate = useNavigate();
    const [projects, setProjects] = useState<Project[]>([]);
    const [pageSize, setPageSize] = useState<number>(10);
    const [pageNum, setPageNum] = useState<number>(1);
    const [totalPages, setTotalPages] = useState<number>(0);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(false);

    useEffect(() => {
        const loadProjects = async () => {
            try{
                setLoading(true);
                const data = await fetchProjects(pageSize, pageNum, selectedCategories);

                setProjects(data.projects);
                setTotalPages(Math.ceil(data.totalNumProjects / pageSize));
            } catch (error) {
                setError((error as Error).message);
            } finally {
                setLoading(false);
            }

        };
        loadProjects();
    }, [pageSize, pageNum, selectedCategories])

    if (loading) {
        return <div>Loading projects...</div>;
    }

    if (error) {
        return <div className='alert alert-danger'>Error: {error}</div>;
    }

    return (
        <>
        <div>
            {projects.map((p) => (
                <div id="projectCard" className="card">
                    <h3 className='card-title'>{p.projectName}</h3>
                    <div className='card-body'>
                        <ul className='list-unstyled'>
                            <li><strong>Type:</strong> {p.projectType}</li>
                            <li><strong>Regional Program:</strong> {p.projectRegionalProgram}</li>
                            <li><strong>Impact:</strong> {p.projectImpact}</li>
                            <li><strong>Phase:</strong> {p.projectPhase}</li>
                            <li><strong>Functionality Status:</strong> {p.projectFunctionalityStatus}</li>
                        </ul>
                        <button 
                        className='btn btn-primary'
                        onClick={() => navigate(`/donate/${p.projectName}/${p.projectId}`)}>
                            Donate
                        </button>
                    </div>
                </div>
            ))}
            <Pagination
                currentPage={pageNum}
                totalPages={totalPages}
                pageSize={pageSize}
                onPageChange={(newPage) => setPageNum(newPage)}
                onPageSizeChange={(newPageSize) => setPageSize(newPageSize)}
            />
        </div>
            
        </>
    );
}

export default ProjectList;
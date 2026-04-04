import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Project } from '../types/Project';

function ProjectList({selectedCategories}: {selectedCategories: string[]}) {
    const navigate = useNavigate();
    const [projects, setProjects] = useState<Project[]>([]);
    const [pageSize, setPageSize] = useState<number>(10);
    const [pageNum, setPageNum] = useState<number>(1);
    const [totalItems, setTotalItems] = useState<number>(0);
    const [totalPages, setTotalPages] = useState<number>(0);

    useEffect(() => {
        const fetchProjecst = async () => {
            const categoryParams = selectedCategories.map((cat) => `projectTypes=${encodeURIComponent(cat)}`)
            .join('&');
            const response = await fetch(`https://localhost:5000/api/Water/AllProjects?pageSize=${pageSize}&pageNum=${pageNum}${selectedCategories.length ? `&${categoryParams }` : ''}`);
            const data = await response.json();
            setProjects(data.projects);
            setTotalItems(data.totalNumProjects);
            setTotalPages(Math.ceil(totalItems / pageSize));

        };
        fetchProjecst();
    }, [pageSize, pageNum, totalItems, selectedCategories])

    return (
        <>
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

            <div style={{ display: 'flex', gap: '6px', alignItems: 'center', marginTop: '12px' }}>
                <button className='btn btn-outline-secondary btn-sm' onClick={() => setPageNum(pageNum - 1)} disabled={pageNum === 1}>
                    &laquo; Prev
                </button>
                {
                    [...Array(totalPages)].map((_, i) => (
                        <button
                            key={i}
                            className={`btn btn-sm ${pageNum === i + 1 ? 'btn-primary' : 'btn-outline-primary'}`}
                            onClick={() => setPageNum(i + 1)}
                        >
                            {i + 1}
                        </button>
                    ))
                }
                <button className='btn btn-outline-secondary btn-sm' onClick={() => setPageNum(pageNum + 1)} disabled={pageNum === totalPages}>
                    Next &raquo;
                </button>
            </div>
            <br />
            <label>
                Results per page:
                <select value={pageSize} onChange={(e) => {
                    setPageSize(Number(e.target.value));
                    setPageNum(1);
                }}>
                    <option value="5">5</option>
                    <option value="10">10</option>
                    <option value="20">20</option>
                </select>
            </label>
        </>
    );
}

export default ProjectList;
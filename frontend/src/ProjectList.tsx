import { useEffect, useState } from 'react';
import type { Project } from './types/Project';

function ProjectList() {
    const [projects, setProjects] = useState<Project[]>([]);

    useEffect(() => {
        const fetchProjecst = async () => {
            const response = await fetch('https://localhost:5000/api/Water/AllProjects');
            const data = await response.json();
            setProjects(data);

        };
        fetchProjecst();
    }, [])

    return (
        <>
            <h1>Project List</h1>
            <br />
            {projects.map((p) => (
                <div id="projectCard">
                    <h3>{p.projectName}</h3>
                    <ul>
                        <li>Type: {p.projectType}</li>
                        <li>Regional Program: {p.projectRegionalProgram}</li>
                        <li>Impact: {p.projectImpact}</li>
                        <li>Phase: {p.projectPhase}</li>
                        <li>Functionality Status: {p.projectFunctionalityStatus}</li>
                    </ul>
                </div>
            ))}
        </>
    );
}

export default ProjectList;
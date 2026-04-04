import { useState } from "react";
import type { Project } from "../types/Project"
import { addProject } from "../api/ProjectsApi";

interface NewProjectFromProps {
    onSuccess: () => void;
    onCancel: () => void;
}       

const NewProjectForm = ({ onSuccess, onCancel }: NewProjectFromProps) => {
    const [formData, setFormData] = useState<Project>({
        projectId: 0,
        projectName: '',
        projectType: '',
        projectRegionalProgram: '',
        projectImpact: '',
        projectPhase: '',
        projectFunctionalityStatus: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    }
    
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await addProject(formData);
        onSuccess();
    }



    return (
        <form onSubmit={handleSubmit} className="new-project-form card p-3 mt-3 border-primary mb-3 bg-light text-dark w-50 mx-auto shadow rounded">
            <h2>Create New Project</h2>
            <label>Project Name:</label>
            <input type="text" name="projectName" value={formData.projectName} onChange={handleChange} />
            <label>Project Type:</label>
            <input type="text" name="projectType" value={formData.projectType} onChange={handleChange} />
            <label>Regional Program:</label>
            <input type="text" name="projectRegionalProgram" value={formData.projectRegionalProgram} onChange={handleChange} />
            <label>Impact:</label>
            <input type="number" name="projectImpact" value={formData.projectImpact} onChange={handleChange} />
            <label>Phase:</label>
            <input type="text" name="projectPhase" value={formData.projectPhase} onChange={handleChange} />
            <label>Functionality Status:</label>
            <input type="text" name="projectFunctionalityStatus" value={formData.projectFunctionalityStatus} onChange={handleChange} />
            <button type="submit">Create Project</button>
            <button type="button" onClick={onCancel}>Cancel</button>
        </form>
    )
}


export default NewProjectForm
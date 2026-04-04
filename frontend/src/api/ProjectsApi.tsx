import type { Project } from '../types/Project';

interface FetchProjectResponse {
    projects: Project[];
    totalNumProjects: number;
}

const API_URL = 'https://waterprojectbackend-bhd0fmapezc2dacq.francecentral-01.azurewebsites.net/api/water';

export const fetchProjects = async (
    pageSize: number,
    pageNum: number,
    selectedCategories: string[]
): Promise<FetchProjectResponse> => {
    try {
        const categoryParams = selectedCategories
            .map((cat) => `projectTypes=${encodeURIComponent(cat)}`)
            .join('&');
        const response = await fetch(
            `${API_URL}/AllProjects?pageSize=${pageSize}&pageNum=${pageNum}${selectedCategories.length ? `&${categoryParams}` : ''}`
        );
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
        return await response.json();
    } catch (error) {
        console.error('Error fetching projects:', error);
        throw error;
    }
};

export const addProject = async (newProject: Project): Promise<Project> => {
    try {
        const response = await fetch(`${API_URL}/AddProject`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newProject)
        });
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('Error adding project:', error);
        throw error;
    }
};

export const updateProject = async (projectId: number, updatedProject: Project): Promise<Project> => {
    try {
        const response = await fetch(`${API_URL}/UpdateProject/${projectId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updatedProject)
        });
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    }
    catch (error) {
        console.error('Error Updating Project')
        throw error;
    }
};

export const deleteProject = async (projectId: number): Promise<void> => {
    try {
        const response = await fetch(`${API_URL}/DeleteProject/${projectId}`,
            {
                method: 'DELETE'
            }
        );
        
        if (!response.ok) {
            throw new Error('Failed to Delete project')
        }
    }
    catch (error) {
        console.error('Error Deleting Project:', error);
        throw error;
    }
}
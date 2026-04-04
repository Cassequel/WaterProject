import { useEffect, useState } from "react";
import './CategoryFilter.css';

function CategoryFilter(
    {selectedCategories, setSelectedCategories}: {selectedCategories: string[], setSelectedCategories: (categories: string[]) => void}) {

    const [categories, setCategories] = useState<string[]>([]);

    useEffect(() => {
        const fetchCategories = async () => {
            try{


            const response = await fetch('https://waterprojectbackend-bhd0fmapezc2dacq.francecentral-01.azurewebsites.net/api/Water/GetProjectTypes');
            const data = await response.json();
            console.log('Fetched categories:', data);
            setCategories(data);
            }
            catch (error) {
                console.error('Error fetching categories:', error);
            }
        };

        fetchCategories();
    }, []);

    function handleCheckboxChange ({target}: {target: HTMLInputElement}) {
        const updatedCategories = selectedCategories.includes(target.value) ? selectedCategories.filter(x => x !== target.value) : [...selectedCategories, target.value];
        setSelectedCategories(updatedCategories);
    }


    return (
        <div className="card p-3 category-filter" style={{ width: '220px', backgroundColor: '#8cb8e4', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)' }}>
            <h5 className="card-title mb-3">Filter by Type</h5>
            <div className="d-flex flex-column gap-2">
                {categories.map((category) => (
                    <div key={category} className="form-check">
                        <input
                            className="form-check-input"
                            type="checkbox"
                            value={category}
                            id={`checkbox-${category}`}
                            style={{ width: '1.2em', height: '1.2em', cursor: 'pointer' }}
                            onChange={handleCheckboxChange}
                        />
                        <label className="form-check-label ms-2" htmlFor={`checkbox-${category}`} style={{ cursor: 'pointer' }}>
                            {category}
                        </label>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default CategoryFilter;
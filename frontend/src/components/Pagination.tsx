interface PaginationProps {
    currentPage: number;
    totalPages: number;
    pageSize: number;
    onPageChange: (newPage: number) => void;
    onPageSizeChange: (newPageSize: number) => void;
}

const Pagination = ({ currentPage, totalPages, pageSize, onPageChange, onPageSizeChange }: PaginationProps) => {
    return (
        <div className="flex item-center justify-center mt-4">
            <div style={{ display: 'flex', gap: '6px', alignItems: 'center', marginTop: '12px' }}>
                    <button className='btn btn-outline-secondary btn-sm' onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1}>
                        &laquo; Prev
                    </button>
                    {
                        [...Array(totalPages)].map((_, i) => (
                            <button
                                key={i}
                                className={`btn btn-sm ${currentPage === i + 1 ? 'btn-primary' : 'btn-outline-primary'}`}
                                onClick={() => onPageChange(i + 1)}
                            >
                                {i + 1}
                            </button>
                        ))
                    }
                    <button className='btn btn-outline-secondary btn-sm' onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages}>
                        Next &raquo;
                    </button>
                </div>
                <br />
                <label>
                    Results per page:
                    <select value={pageSize} onChange={(e) => {
                        onPageSizeChange(Number(e.target.value));
                        onPageChange(1);
                    }}>
                        <option value="5">5</option>
                        <option value="10">10</option>
                        <option value="20">20</option>
                    </select>
                </label>
        </div>
    )
}

export default Pagination;
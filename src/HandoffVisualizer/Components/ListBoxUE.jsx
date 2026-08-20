import React, { useState } from 'react';
import { bstation as bstation_, power } from '../../utils.mjs';

const ListBox = (props) => {
    // console.log(props.cars);
    let bstation = props.cars;

    const [isModalOpen, setIsModalOpen] = useState(false); // Control the visibility of the modal
    const [newRow, setNewRow] = useState(''); // New Row value
    const [newCol, setNewCol] = useState(''); // New Col value

    // Open the modal
    const openModal = () => {
        setIsModalOpen(true);
    };

    // Close the modal
    const closeModal = () => {
        setIsModalOpen(false);
        setNewRow('');
        setNewCol('');
    };

    // Delete an item
    const handleDelete = (index) => {
        if (bstation.length === 1) return;
        bstation.splice(index, 1);
        props.onClick();
    };

    // Add a new item
    const handleAdd = () => {
        if (newRow && newCol) {
            let row = parseInt(newRow) - 1;
            let col = parseInt(newCol) - 1;
            bstation.push({
                row,
                col,
                dir: (col) > 13 ? 3 : 1,
                bs: 0 % bstation_.length,
                power: power(row, col, bstation[0 % bstation.length]),
                handoff: false,
            });
            props.onClick();
            closeModal(); // Close the modal after adding
        } else {
            alert('Please enter valid row and column values!');
        }
    };

    return (
        <div style={{ textAlign: 'center' }}>
            {/* Trigger button */}
            <button onClick={openModal} style={styles.openButton}>
                Open UE LIST
            </button>

            {/* Modal */}
            {isModalOpen && (
                <div style={styles.modalOverlay}>
                    <div style={styles.modalContent}>
                        <h2 style={styles.modalHeader}>UE LIST</h2>
                        <ul style={styles.modalContentUl}>
                            {bstation.map((item, index) => (
                                <li key={index} style={styles.listItem}>
                                    <span>
                                        <span>{index + 1}：</span>
                                        row: {item.row + 1}, col: {item.col + 1}
                                    </span>
                                    <button onClick={() => handleDelete(index)} style={styles.deleteButton}>
                                        Del
                                    </button>
                                </li>
                            ))}
                        </ul>

                        {/* Add input fields */}
                        <div style={styles.addForm}>
                            <input
                                min={1}
                                max={21}
                                type="number"
                                placeholder="row"
                                value={newRow}
                                onChange={(e) => setNewRow(e.target.value)}
                                style={styles.input}
                            />
                            <input
                                min={1}
                                max={29}
                                type="number"
                                placeholder="col"
                                value={newCol}
                                onChange={(e) => setNewCol(e.target.value)}
                                style={styles.input}
                            />
                            <button onClick={handleAdd} style={styles.addButton}>
                                Add
                            </button>
                        </div>

                        {/* Close button */}
                        <button onClick={closeModal} style={styles.closeButton}>
                            Close
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

// Styles
const styles = {
    openButton: {
        padding: '5px 20px',
        backgroundColor: '#4CAF50',
        color: '#000',
        border: 'none',
        borderRadius: '5px',
        fontSize: '14px',
        cursor: 'pointer',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
        transition: 'background-color 0.3s',
    },
    openButtonHover: {
        backgroundColor: '#45a049',
    },
    modalOverlay: {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 9999,
    },
    modalContent: {
        backgroundColor: '#fff',
        padding: '1rem',
        borderRadius: '8px',
        width: '350px',
        fontSize: '0.8rem',
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
    },
    modalContentUl: {
        maxHeight: '45vh',
        overflowY: 'auto',
    },
    modalHeader: {
        textAlign: 'center',
        marginBottom: '1rem',
        fontSize: '1rem',
        fontWeight: 'bold',
        color: '#333',
    },
    listItem: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '6px 0',
        borderBottom: '1px solid #ddd',
        color: '#000',
    },
    deleteButton: {
        backgroundColor: '#f44336',
        color: '#fff',
        border: 'none',
        padding: '6px 12px',
        borderRadius: '4px',
        cursor: 'pointer',
        fontSize: '12px',
        transition: 'background-color 0.3s',
    },
    deleteButtonHover: {
        backgroundColor: '#e53935',
    },
    addForm: {
        marginTop: '16px',
        display: 'flex',
        gap: '10px',
        justifyContent: 'space-between',
    },
    input: {
        padding: '2px 6px',
        width: '45%',
        border: '1px solid #ddd',
        borderRadius: '4px',
        fontSize: '14px',
    },
    addButton: {
        padding: '8px 16px',
        backgroundColor: '#2196F3',
        color: '#fff',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        fontSize: '14px',
        whiteSpace: 'nowrap',
    },
    closeButton: {
        padding: '10px 20px',
        backgroundColor: 'rgba(230,0,255,0.62)',
        color: '#fff',
        border: 'none',
        borderRadius: '4px',
        width: '100%',
        marginTop: '20px',
        cursor: 'pointer',
    },
};

export default ListBox;
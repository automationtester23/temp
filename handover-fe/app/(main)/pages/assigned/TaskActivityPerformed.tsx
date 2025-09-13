import { InputText } from 'primereact/inputtext';
import { Dropdown } from 'primereact/dropdown';
import { Button } from 'primereact/button';
import React, { useState } from 'react';

type StatusType = 'Completed' | 'In Progress' | 'Pending' | '';

export type  TaskRow ={
    task: string;
    status: string;
}

interface Props {
    rows: TaskRow[];
    onChange: (data: TaskRow[]) => void;
}


export default function  TaskActivityPerformed({rows, onChange}: Props){
    /*const [rows, setRows] = useState<TaskRow[]>([
        { task: '', status: '' },
    ]);*/

    const statusOptions = [
        { label: 'Completed', value: 'Completed' },
        { label: 'In Progress', value: 'In Progress' },
        { label: 'Pending', value: 'Pending' },
    ];

    const addRow = () => {
        const newRow: TaskRow = { task: '', status: '' };
        const newRows = [...rows, newRow];
        onChange(newRows);
    };

    const deleteRow = (index: number) => {
        const newRows = rows.filter((_, i) => i !== index);
        onChange(newRows);
    };

    const updateRow = (index: number, field: keyof TaskRow, value: StatusType | string) => {
        const newRows = [...rows];
        newRows[index][field] = value as any;
        onChange(newRows);
    };

    return (
        <div>
            <div className="flex align-items-center justify-content-between mb-4">
                <h6 className="m-0">Task & Activity Performed</h6>
                <Button icon="pi pi-plus" rounded text onClick={addRow} severity="info" />
            </div>

            {/* Header row */}
            {rows.length > 0 && (
                <div className="grid font-bold mb-2">
                    <div className="col-9 mr-4">Task / Activity</div>
                    <div className="col-2 mr-4">Status</div>
                </div>
            )}

            {rows.map((row, index) => (
                <div key={index} className="grid mb-4 align-items-center">
                    <InputText
                        className="col-9 mr-4"
                        value={row.task}
                        onChange={(e) => updateRow(index, 'task', e.target.value)}
                        placeholder="Enter task or activity"
                    />

                    <Dropdown
                        className="col-2 mr-2"
                        value={row.status}
                        options={statusOptions}
                        onChange={(e) => updateRow(index, 'status', e.value)}
                        placeholder="Select Status"
                    />  

                    <Button
                        icon="pi pi-trash"
                        className="p-button-danger"
                        onClick={() => deleteRow(index)}
                    />
                </div>
            ))}
        </div>
    );
};

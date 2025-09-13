import { InputText } from 'primereact/inputtext';
import { Calendar } from 'primereact/calendar';
import { Button } from 'primereact/button';
import React, { useState } from 'react';

export type UpcomingTaskRow = {
    taskName: string;
    plannedDate: string;
    notes: string;
}

interface Props {
    rows: UpcomingTaskRow[];
    onChange: (rows: UpcomingTaskRow[]) => void;
}

export default function UpcomingTasks({rows, onChange}: Props) {
    /*const [rows, setRows] = useState<UpcomingTaskRow[]>([
        { taskName: '', plannedDate: '', notes: '' },
    ]);*/

    const addRow = () => {
        const newRow: UpcomingTaskRow = { taskName: '', plannedDate: '', notes: '' };
        const newRows = [...rows, newRow];
        onChange(newRows);
    };

    const deleteRow = (index: number) => {
        const newRows = rows.filter((_, i) => i !== index);
        onChange(newRows);
    };

    const updateRow = (index: number, field: keyof UpcomingTaskRow, value: any) => {
        const newRows = [...rows];
        newRows[index][field] = value;
        onChange?.(newRows);
    };

    return (
        <div>
            <div className="flex align-items-center justify-content-between mb-4">
                <h6 className="m-0">Upcoming Tasks</h6>
                <Button icon="pi pi-plus" rounded text onClick={addRow} severity="info" />
            </div>

            {/* Header row */}
            {rows.length > 0 && (
            <div className="grid font-bold mb-2">
                <div className="col-4 mr-2">Task Name</div>
                <div className="col-3 mr-2">Planned Date</div>
                <div className="col-4 mr-2">Notes</div>
            </div>
            )}

            {rows.map((row, index) => (
                <div key={index} className="grid mb-4 align-items-center">
                    <InputText
                        className="col-4 mr-2"
                        value={row.taskName}
                        onChange={(e) => updateRow(index, 'taskName', e.target.value)}
                        placeholder="Enter task name"
                    />

                    <Calendar
                        className="col-3 mr-2"
                        value={row.plannedDate ? new Date(row.plannedDate) : null}
                        onChange={(e) => updateRow(index, 'plannedDate', e.value)}
                        placeholder="Select planned date"
                        dateFormat="dd/mm/yy"
                    />

                    <InputText
                        className="col-4 mr-2"
                        value={row.notes}
                        onChange={(e) => updateRow(index, 'notes', e.target.value)}
                        placeholder="Enter notes"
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
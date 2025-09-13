import { InputText } from 'primereact/inputtext';
import { Dropdown } from 'primereact/dropdown';
import { Button } from 'primereact/button';
import React, { useState } from 'react';

export type ActionItemRow = {
    actionItem: string;
    status: 'Pending' | 'Resolved' | 'Blocked' | '';
}

interface Props {
    rows: ActionItemRow[];
    onChange: (data: ActionItemRow[]) => void;
}

export default function ActionItems({rows, onChange}: Props) {
    /*const [rows, setRows] = useState<ActionItemRow[]>([
        { actionItem: '', status: '' },
    ]);*/

    const statusOptions = [
        { label: 'Pending', value: 'Pending' },
        { label: 'Resolved', value: 'Resolved' },
        { label: 'Blocked', value: 'Blocked' },
    ];

    const addRow = () => {
        const newRow: ActionItemRow = { actionItem: '', status: '' };
        const newRows= [...rows, newRow];
        onChange(newRows);
    };

    const deleteRow = (index: number) => {
        const newRows = rows.filter((_, i) => i !== index);
        onChange(newRows);
    };

    const updateRow = <K extends keyof ActionItemRow>(
        index: number,
        field: K,
        value: ActionItemRow[K]
    ) => {
        const newRows = [...rows];
        newRows[index][field] = value;
        onChange(newRows);
    };

    

    return (
        <div>
            <div className="flex align-items-center justify-content-between mb-4">
                <h6 className="m-0">Action Items</h6>
                <Button icon="pi pi-plus" rounded text onClick={addRow} severity="info" />
            </div>

            {/* Header row */}
            {rows.length > 0 && (
                <div className="grid font-bold mb-2">
                    <div className="col-9 mr-4">Action Item</div>
                    <div className="col-2 mr-4">Status</div>
                </div>
            )}

            {rows.map((row, index) => (
                <div key={index} className="grid mb-4 align-items-center">
                    <InputText
                        className="col-9 mr-4"
                        value={row.actionItem}
                        onChange={(e) => updateRow(index, 'actionItem', e.target.value)}
                        placeholder="Enter action item"
                    />

                    <Dropdown
                        className="col-2 mr-2"
                        value={row.status}
                        options={statusOptions}
                        onChange={(e) => updateRow(index, 'status', e.value)}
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
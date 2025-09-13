import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import React, { useState } from 'react';

export type TicketRow ={
    assignmentGroup: string;
    fromPreviousShift: string;
    newTickets: string;
    resolved: string;
}



interface Props {
    rows: TicketRow[];
  onChange: (rows: TicketRow[]) => void;
}
export default function AssignedTicketMetrics({ rows, onChange }: Props) {
    /*const [rows, setRows] = useState<TicketRow[]>([
        { assignmentGroup: '', fromPreviousShift: '', newTickets: '', resolved: '' },
    ]);*/

    const addRow = () => {
        // ensure at least one row always exists
        const newRows= [...rows, { assignmentGroup: '', fromPreviousShift: '', newTickets: '', resolved: '' }];
        onChange(newRows);
    };

    const deleteRow = (index: number) => {
        //if (rows.length === 1) return; 
        const newRows = rows.filter((_, i) => i !== index);
        onChange(newRows);
    };

    const updateRow = <K extends keyof TicketRow>(
        index: number,
        field: K,
        value: TicketRow[K]
    ) => {
        const newRows = [...rows];
        newRows[index][field] = value;
        onChange(newRows);
    };

    return (
        <div>
            <div className="flex align-items-center justify-content-between mb-4">
                <h6 className="m-0">Assigned Ticket Metrics</h6>
                <Button icon="pi pi-plus" rounded text onClick={addRow} severity="info" />
            </div>

            {/* Header row */}
            {rows.length > 0 && (
                <div className="grid font-bold mb-2">
                    <div className="col-8 mr-2">Assignment Group</div>
                    <div className="col-1 mr-2">Previous Shift</div>
                    <div className="col-1 mr-2">New</div>
                    <div className="col-1 mr-2">Resolved</div>
                </div>
            )}
            

            {rows.map((row, index) => (
                <div key={index} className="grid mb-4 align-items-center">
                        <InputText className="col-8 mr-2"
                            value={row.assignmentGroup}
                            onChange={(e) => updateRow(index, 'assignmentGroup', e.target.value)}
                        />


                        <InputText className="col-1 mr-2"
                            value={row.fromPreviousShift.toString()}
                            type="number"
                            onChange={(e) => updateRow(index, 'fromPreviousShift', e.target.value)}
                        />

                        <InputText className="col-1 mr-2"
                            value={row.newTickets.toString()}
                            type="number"
                            onChange={(e) => updateRow(index, 'newTickets', e.target.value)}
                        />
                   
                   
                        <InputText className="col-1 mr-2"
                            value={row.resolved.toString()}
                            type="number"
                            onChange={(e) => updateRow(index, 'resolved', e.target.value)}
                        />
                        <Button icon="pi pi-trash" className="p-button-danger" onClick={() => deleteRow(index)} />
                </div>
            ))}
        </div>
    );
}



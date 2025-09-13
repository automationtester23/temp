/* eslint-disable @next/next/no-img-element */
'use client';
import { Button } from 'primereact/button';
import { Chart } from 'primereact/chart';
import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import { Menu } from 'primereact/menu';
import React, { useContext, useEffect, useRef, useState, useMemo } from 'react';
import { ProductService } from '../../demo/service/ProductService';
import { LayoutContext } from '../../layout/context/layoutcontext';
import  AssignedTicketMetrics , {TicketRow} from './pages/assigned/AssignedTicketMetrics';
import TaskActivityPerformed,{TaskRow} from './pages/assigned/TaskActivityPerformed';
import UpcomingTasks, {UpcomingTaskRow} from './pages/assigned/UpcomingTasks';
import ActionItems,{ActionItemRow} from './pages/assigned/ActionItems'; 
import Link from 'next/link';
import { Demo } from '@/types';
import { ChartData, ChartOptions } from 'chart.js';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { Dropdown } from 'primereact/dropdown';
import { MultiSelect } from "primereact/multiselect";
import { TabView, TabPanel } from 'primereact/tabview';
import axios from 'axios';

type PlatformData = {
  name: string;
  assignedTicketMetrics: TicketRow[];
  taskActivityPerformed: TaskRow[];
  upcomingTasks: UpcomingTaskRow[];
  actionItems: ActionItemRow[];
};
const platforms = [
  "PO - Card Processing",
  "PO - School Solutions",
  "Robi-ops",
];

axios.defaults.baseURL = 'http://127.0.0.1:5000';

const lineData: ChartData = {
    labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
    datasets: [
        {
            label: 'First Dataset',
            data: [65, 59, 80, 81, 56, 55, 40],
            fill: false,
            backgroundColor: '#2f4860',
            borderColor: '#2f4860',
            tension: 0.4
        },
        {
            label: 'Second Dataset',
            data: [28, 48, 40, 19, 86, 27, 90],
            fill: false,
            backgroundColor: '#00bb7e',
            borderColor: '#00bb7e',
            tension: 0.4
        }
    ]
};

interface DropdownItem {
    name: string;
    code: string;
}




export default function Dashboard () {
    const [data, setData] = useState<Record<string, PlatformData>>(
    () =>
      Object.fromEntries(
        platforms.map((name) => [
          name,
          {
            name,
            assignedTicketMetrics: [],
            taskActivityPerformed: [],
            upcomingTasks: [],
            actionItems: [],
          },
        ])
      )
  );

  const updateSection = <K extends keyof PlatformData>(
    platform: string,
    section: K,
    value: PlatformData[K]
  ) => {
    setData((prev) => ({
      ...prev,
      [platform]: {
        ...prev[platform],
        [section]: value,
      },
    }));
  };

  const handleSubmit = async (e:  React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const output = {
      status: "success",
      lastUpdated: new Date().toISOString(),
      handoverdetails: {
        platforms: Object.values(data), // 👈 your platforms list
        shiftname: selectedShift || "",
        catchUpAttendees: selectedAttendees.map((a) => a.name),
        uid: "12345",
        nextshiftpoc: selectedPOC.map((p) => p.name),
        nextOnCall :selectedOnCall.map((o) => o.name),
        lastUpdatedTime: new Date().toISOString(),
      },
    };
    try {
      const response = await axios.post('/handover/details', output);
      console.log('User added successfully:', response.data);
      // Handle success (e.g., show a success message, redirect, etc.)
    } catch (error) {
      console.error('Error adding user:', error);
      // Handle error (e.g., show an error message)
    }
  }

  const exportJSON = () => {
    const output = {
      status: "success",
      lastUpdated: new Date().toISOString(),
      handoverdetails: {
        platforms: Object.values(data), // 👈 your platforms list
        shiftname: selectedShift || "",
        catchUpAttendees: selectedAttendees.map((a) => a.name),
        uid: "12345",
        nextshiftpoc: selectedPOC.map((p) => p.name),
        nextOnCall :selectedOnCall.map((o) => o.name),
        lastUpdatedTime: new Date().toISOString(),
      },
    };
    console.log("Generated JSON:", output);
    alert("Check console for JSON output ✅");
  };
    const [products, setProducts] = useState<Demo.Product[]>([]);
    const menu1 = useRef<Menu>(null);
    const menu2 = useRef<Menu>(null);
    const [lineOptions, setLineOptions] = useState<ChartOptions>({});
    const { layoutConfig } = useContext(LayoutContext);

    const applyLightTheme = () => {
        const lineOptions: ChartOptions = {
            plugins: {
                legend: {
                    labels: {
                        color: '#495057'
                    }
                }
            },
            scales: {
                x: {
                    ticks: {
                        color: '#495057'
                    },
                    grid: {
                        color: '#ebedef'
                    }
                },
                y: {
                    ticks: {
                        color: '#495057'
                    },
                    grid: {
                        color: '#ebedef'
                    }
                }
            }
        };

        setLineOptions(lineOptions);
    };

    const shifts = [
        { name: "Morning", code: "MOR" },
        { name: "Evening", code: "EVE" },
        { name: "Night", code: "NIT" },
    ];
    const catchupAttendees = [
        { name: "Alice", code: "A" },
        { name: "Bob", code: "B" },
        { name: "Charlie", code: "C" },
    ];
    const nextShiftPOC = [
        { name: "David", code: "D" },
        { name: "Eve", code: "E" },
        { name: "Frank", code: "F" },
    ];

    const nextOnCall = [
        { name: "George", code: "G" },
        { name: "Hannah", code: "H" },
        { name: "Ian", code: "I" },
    ];

    const [selectedShift, setSelectedShift] = useState<any[]>([]);
    const [selectedAttendees, setSelectedAttendees] = useState<any[]>([]);
    const [selectedPOC, setSelectedPOC] = useState<any[]>([]);
    const [selectedOnCall, setSelectedOnCall] = useState<any[]>([]);

    // Child component data
    const [ticketMetrics, setTicketMetrics] = useState<TicketRow[]>([]);
    const [taskActivity, setTaskActivity] = useState<TaskRow[]>([]);
    const [upcomingTasks, setUpcomingTasks] = useState<UpcomingTaskRow[]>([]);
    const [actionItems, setActionItems] = useState<ActionItemRow[]>([]);

    const applyDarkTheme = () => {
        const lineOptions = {
            plugins: {
                legend: {
                    labels: {
                        color: '#ebedef'
                    }
                }
            },
            scales: {
                x: {
                    ticks: {
                        color: '#ebedef'
                    },
                    grid: {
                        color: 'rgba(160, 167, 181, .3)'
                    }
                },
                y: {
                    ticks: {
                        color: '#ebedef'
                    },
                    grid: {
                        color: 'rgba(160, 167, 181, .3)'
                    }
                }
            }
        };

        setLineOptions(lineOptions);
    };

    useEffect(() => {
        ProductService.getProductsSmall().then((data) => setProducts(data));
    }, []);

    useEffect(() => {
        if (layoutConfig.colorScheme === 'light') {
            applyLightTheme();
        } else {
            applyDarkTheme();
        }
    }, [layoutConfig.colorScheme]);


    return (
        <div className="grid">
            <div className="col-12">
                <div className="card">
                <div className="flex justify-between items-center mb-3">
                    <h5 className="m-0">HandOver Application</h5>
                    <Button 
                    label="Save" 
                    icon="pi pi-check" 
                    onClick={handleSubmit} 
                    className="ml-auto"
                />
            </div>
        </div>
            </div> 
            <div className="col-12">
                <div className="card">
                    <div className="p-fluid formgrid grid">
                        {/* Shift Name */}
                        <div className="field col-3">
                            <label htmlFor="shiftName">Shift Name</label>
                            <Dropdown
                            id="shiftName"
                            options={shifts}
                            value={selectedShift}
                            onChange={(e) => setSelectedShift(e.value)}
                            optionLabel="name"
                            />
                        </div>
                        
                        {/* Catchup Attendees */}
                        <div className="field col-3">
                            <label htmlFor="catchupAttendees">Catchup Attendees</label>
                            <MultiSelect
                                id="catchupAttendees"
                                options={catchupAttendees}
                                value={selectedAttendees}
                                onChange={(e) => setSelectedAttendees(e.value)}
                                optionLabel="name"
                            />
                        </div>

                        {/* Next Shift POC */}
                        <div className="field col-3">
                            <label htmlFor="nextShiftPOC">Next Shift POC</label>
                            <MultiSelect
                                id="nextShiftPOC"
                                options={nextShiftPOC}
                                value={selectedPOC}
                                onChange={(e) => setSelectedPOC(e.value)}
                                optionLabel="name"
                            />
                        </div>

                        {/* Next OnCall */}
                        <div className="field col-3">
                            <label htmlFor="nextOnCall">Next OnCall</label>
                            <MultiSelect
                                id="nextOnCall"
                                options={nextOnCall}
                                value={selectedOnCall}
                                onChange={(e) => setSelectedOnCall(e.value)}
                                optionLabel="name"
                            />
                        </div>
                    </div>
                </div>
            </div>
            <div className="col-12">
                <div className="card" id="platformsections">
                    
                    <TabView>
                        { platforms.map((platform) => (
                            <TabPanel key={platform} header={platform}>
                                <div className="card" id="platformsections">
                                    <h5>Platform: {platform}</h5>
                                    <div className="card">
                                        <AssignedTicketMetrics rows={data[platform].assignedTicketMetrics} onChange={(rows) =>updateSection(platform, "assignedTicketMetrics", rows)} />
                                        <TaskActivityPerformed rows={data[platform].taskActivityPerformed} onChange={(rows) =>updateSection(platform,"taskActivityPerformed",rows)} />
                                        <UpcomingTasks rows={data[platform].upcomingTasks} onChange={(rows) =>updateSection(platform, "upcomingTasks", rows)}/>
                                        <ActionItems rows={data[platform].actionItems} onChange={(rows) =>updateSection(platform, "actionItems", rows)}/>
                                    </div>
                                </div>
                            </TabPanel>
                    ))}
                    </TabView>
                </div>
            </div> 
            
        </div>
    );
};

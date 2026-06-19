import { create } from "zustand";
import {
  defaultClients,
  defaultPrograms,
  defaultReports,
  defaultSchedule,
  Client,
  Program,
  ReportEntry,
  ScheduleItem,
} from "./mock-data";

interface AdminState {
  clients: Client[];
  programs: Program[];
  schedule: ScheduleItem[];
  reports: ReportEntry[];
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  addClient: (client: Client) => void;
  updateClient: (client: Client) => void;
  deleteClient: (id: string) => void;
  addProgram: (program: Program) => void;
  updateProgram: (program: Program) => void;
  deleteProgram: (id: string) => void;
  toggleProgramActive: (id: string) => void;
  toggleScheduleStatus: (id: string) => void;
  addScheduleItem: (item: ScheduleItem) => void;
  updateScheduleItem: (item: ScheduleItem) => void;
  deleteScheduleItem: (id: string) => void;
  addReport: (entry: ReportEntry) => void;
  updateReport: (entry: ReportEntry) => void;
  deleteReport: (id: string) => void;
  resetData: () => void;
}

export const useAdminStore = create<AdminState>((set) => ({
  clients: defaultClients,
  programs: defaultPrograms,
  schedule: defaultSchedule,
  reports: defaultReports,
  searchTerm: "",
  setSearchTerm: (value) => set({ searchTerm: value }),
  addClient: (client) => set((state) => ({ clients: [client, ...state.clients] })),
  updateClient: (client) =>
    set((state) => ({
      clients: state.clients.map((item) =>
        item.id === client.id ? { ...item, ...client } : item
      ),
    })),
  deleteClient: (id) =>
    set((state) => ({ clients: state.clients.filter((item) => item.id !== id) })),
  addProgram: (program) => set((state) => ({ programs: [program, ...state.programs] })),
  updateProgram: (program) =>
    set((state) => ({
      programs: state.programs.map((item) =>
        item.id === program.id ? { ...item, ...program } : item
      ),
    })),
  deleteProgram: (id) =>
    set((state) => ({ programs: state.programs.filter((item) => item.id !== id) })),
  toggleProgramActive: (id) =>
    set((state) => ({
      programs: state.programs.map((item) =>
        item.id === id ? { ...item, active: !item.active } : item
      ),
    })),
  toggleScheduleStatus: (id) =>
    set((state) => ({
      schedule: state.schedule.map((item) => ({
        ...item,
        status:
          item.id === id
            ? item.status === "done"
              ? "planned"
              : "done"
            : item.status,
      })),
    })),
  addScheduleItem: (item) => set((state) => ({ schedule: [item, ...state.schedule] })),
  updateScheduleItem: (item) =>
    set((state) => ({
      schedule: state.schedule.map((entry) =>
        entry.id === item.id ? { ...entry, ...item } : entry
      ),
    })),
  deleteScheduleItem: (id) =>
    set((state) => ({ schedule: state.schedule.filter((item) => item.id !== id) })),
  addReport: (entry) => set((state) => ({ reports: [entry, ...state.reports] })),
  updateReport: (entry) =>
    set((state) => ({
      reports: state.reports.map((item) =>
        item.id === entry.id ? { ...item, ...entry } : item
      ),
    })),
  deleteReport: (id) =>
    set((state) => ({ reports: state.reports.filter((item) => item.id !== id) })),
  resetData: () =>
    set({
      clients: defaultClients,
      programs: defaultPrograms,
      schedule: defaultSchedule,
      reports: defaultReports,
      searchTerm: "",
    }),
}));

export interface Action { id: string; time: string; description: string; impact?: string; }
export interface ClassroomEvent { id: string; time: string; event: string; }
export interface Seat { id: string; status: 'green' | 'yellow' | 'red' | 'gray'; name?: string; }

export interface ClassroomState {
  courseName: string;
  className: string;
  status: 'welcome' | 'prep' | 'running' | 'paused' | 'ended' | 'report';
  startTime: string | null;
  teacherActions: Action[];
  events: ClassroomEvent[];
  seats: Seat[];
}

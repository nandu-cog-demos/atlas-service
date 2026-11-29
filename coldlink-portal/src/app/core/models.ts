export interface FleetUnit {
  id: string;
  name: string;
  site: string;
  region: string;
  temperature: number;
  setpoint: number;
  status: 'Healthy' | 'Watch' | 'Alarm';
  lastSeen: string;
  firmware: string;
}

export interface Alarm {
  id: string;
  unitId: string;
  severity: 'High' | 'Medium' | 'Low';
  title: string;
  opened: string;
  acknowledged: boolean;
}

export interface Site {
  id: string;
  name: string;
  city: string;
  units: number;
  owner: string;
  status: 'Online' | 'Degraded' | 'Offline';
}

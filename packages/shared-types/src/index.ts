export type DataSourceType = "OBSERVED" | "SIMULATED" | "PREDICTED";

export type UserRole = "ADMIN" | "OPERATOR" | "VIEWER";

export type AlertSeverity = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

export type CongestionLevel = "LOW" | "MODERATE" | "HIGH" | "SEVERE";

export interface DataMetadata {
  sourceType: DataSourceType;
  provider: string;
  timestamp: string;
}

export interface TrafficObservation {
  id: string;
  districtId: string;
  vehicleCount: number;
  averageSpeed: number;
  congestion: CongestionLevel;
  metadata: DataMetadata;
}

export interface WeatherObservation {
  temperature: number;
  humidity: number;
  windSpeed: number;
  condition: string;
  metadata: DataMetadata;
}

export interface CityAlert {
  id: string;
  title: string;
  description: string;
  severity: AlertSeverity;
  districtId: string;
  status: "ACTIVE" | "ACKNOWLEDGED" | "RESOLVED";
  createdAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

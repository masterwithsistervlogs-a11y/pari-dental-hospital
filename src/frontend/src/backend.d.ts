import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface AppointmentRequest {
    fullName: string;
    preferredDate: string;
    phone: string;
    treatmentType: string;
}
export type Timestamp = bigint;
export type BookingResult = {
    __kind__: "ok";
    ok: AppointmentId;
} | {
    __kind__: "err";
    err: string;
};
export type AppointmentId = bigint;
export interface Appointment {
    id: AppointmentId;
    createdAt: Timestamp;
    fullName: string;
    preferredDate: string;
    phone: string;
    treatmentType: string;
}
export interface backendInterface {
    bookAppointment(req: AppointmentRequest): Promise<BookingResult>;
    getAppointments(): Promise<Array<Appointment>>;
}

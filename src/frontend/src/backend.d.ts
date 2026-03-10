import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Inquiry {
    id: bigint;
    checkInDate: string;
    guestName: string;
    email: string;
    message: string;
    checkOutDate: string;
    phone: string;
    roomType: string;
}
export interface backendInterface {
    addAdmin(newAdmin: Principal): Promise<void>;
    getAllInquiries(): Promise<Array<Inquiry>>;
    getInquiryById(id: bigint): Promise<Inquiry>;
    initAdmin(): Promise<void>;
    removeAdmin(adminToRemove: Principal): Promise<void>;
    submitInquiry(guestName: string, email: string, phone: string, checkInDate: string, checkOutDate: string, roomType: string, message: string): Promise<bigint>;
}

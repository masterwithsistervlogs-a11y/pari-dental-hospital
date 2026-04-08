import type { backendInterface } from "../backend";

export const mockBackend: backendInterface = {
  bookAppointment: async (_req) => ({
    __kind__: "ok",
    ok: BigInt(1),
  }),
  getAppointments: async () => [
    {
      id: BigInt(1),
      createdAt: BigInt(Date.now()),
      fullName: "Ramya Krishnan",
      preferredDate: "2026-04-15",
      phone: "+91 98842 42784",
      treatmentType: "Teeth Cleaning",
    },
  ],
};

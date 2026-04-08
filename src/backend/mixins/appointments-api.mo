import Types "../types/appointments";
import AppointmentsLib "../lib/appointments";
import List "mo:core/List";
import Runtime "mo:core/Runtime";

mixin (
  appointments : List.List<Types.Appointment>,
) {
  public func bookAppointment(req : Types.AppointmentRequest) : async Types.BookingResult {
    Runtime.trap("not implemented");
  };

  public query func getAppointments() : async [Types.Appointment] {
    Runtime.trap("not implemented");
  };
};

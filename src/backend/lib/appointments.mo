import Types "../types/appointments";
import List "mo:core/List";
import Runtime "mo:core/Runtime";

module {
  public type Appointment = Types.Appointment;
  public type AppointmentRequest = Types.AppointmentRequest;
  public type BookingResult = Types.BookingResult;

  public func book(
    appointments : List.List<Appointment>,
    req : AppointmentRequest,
  ) : Appointment {
    Runtime.trap("not implemented");
  };

  public func listAll(appointments : List.List<Appointment>) : [Appointment] {
    Runtime.trap("not implemented");
  };
};

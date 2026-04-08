import Types "types/appointments";
import AppointmentsMixin "mixins/appointments-api";
import List "mo:core/List";

actor {
  let appointments = List.empty<Types.Appointment>();

  include AppointmentsMixin(appointments);
};

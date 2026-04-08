import Common "common";

module {
  public type AppointmentId = Common.AppointmentId;
  public type Timestamp = Common.Timestamp;

  public type AppointmentRequest = {
    fullName : Text;
    phone : Text;
    treatmentType : Text;
    preferredDate : Text;
  };

  public type Appointment = {
    id : AppointmentId;
    fullName : Text;
    phone : Text;
    treatmentType : Text;
    preferredDate : Text;
    createdAt : Timestamp;
  };

  public type BookingResult = {
    #ok : AppointmentId;
    #err : Text;
  };
};

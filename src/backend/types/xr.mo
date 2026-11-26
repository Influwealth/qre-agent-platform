module {
  public type XRDeviceType = { #quest; #hololens; #vision_pro; #webxr; #other };

  public type XRSession = {
    id : Text;
    user_principal : Text;
    device_type : XRDeviceType;
    started_at : Nat64;
    last_heartbeat : Nat64;
    data_scope : [Text];
  };
};

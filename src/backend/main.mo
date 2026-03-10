import Map "mo:core/Map";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Iter "mo:core/Iter";
import Text "mo:core/Text";

actor {
  type Inquiry = {
    id : Nat;
    guestName : Text;
    email : Text;
    phone : Text;
    checkInDate : Text;
    checkOutDate : Text;
    roomType : Text;
    message : Text;
  };

  module Inquiry {
    public func compare(a : Inquiry, b : Inquiry) : Order.Order {
      Nat.compare(a.id, b.id);
    };
  };

  var nextId = 0;
  let inquiries = Map.empty<Nat, Inquiry>();
  let admins = Map.empty<Principal, Bool>();

  // Initialize first admin as the creator of the canister
  public shared ({ caller }) func initAdmin() : async () {
    if (admins.isEmpty()) {
      admins.add(caller, true);
    };
  };

  func isAdmin(caller : Principal) : Bool {
    switch (admins.get(caller)) {
      case (null) { false };
      case (?true) { true };
      case (_) { false };
    };
  };

  public shared ({ caller }) func submitInquiry(
    guestName : Text,
    email : Text,
    phone : Text,
    checkInDate : Text,
    checkOutDate : Text,
    roomType : Text,
    message : Text,
  ) : async Nat {
    let id = nextId;
    let newInquiry : Inquiry = {
      id;
      guestName;
      email;
      phone;
      checkInDate;
      checkOutDate;
      roomType;
      message;
    };
    inquiries.add(id, newInquiry);
    nextId += 1;
    id;
  };

  public shared ({ caller }) func addAdmin(newAdmin : Principal) : async () {
    if (not isAdmin(caller)) {
      Runtime.trap("Only admins can add new admins");
    };
    admins.add(newAdmin, true);
  };

  public shared ({ caller }) func removeAdmin(adminToRemove : Principal) : async () {
    if (not isAdmin(caller)) {
      Runtime.trap("Only admins can remove admins");
    };
    admins.remove(adminToRemove);
  };

  public query ({ caller }) func getAllInquiries() : async [Inquiry] {
    if (not isAdmin(caller)) {
      Runtime.trap("Access denied: Admins only");
    };
    inquiries.values().toArray().sort();
  };

  public query ({ caller }) func getInquiryById(id : Nat) : async Inquiry {
    switch (inquiries.get(id)) {
      case (null) { Runtime.trap("Inquiry not found") };
      case (?inquiry) { inquiry };
    };
  };
};

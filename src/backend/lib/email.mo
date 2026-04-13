import Debug "mo:core/Debug";

module {

  /// Send OTP email — stub logs to debug (wire real email extension later).
  public func sendOtpEmail(email : Text, otp : Text, orderRef : Text) {
    Debug.print("OTP email: " # otp # " for " # email # " order=" # orderRef);
  };

  /// Send payment link email — stub logs to debug.
  public func sendPaymentLinkEmail(email : Text, paymentLink : Text, orderRef : Text) {
    Debug.print("Payment link email: " # paymentLink # " for " # email # " order=" # orderRef);
  };

  /// Send order confirmation email — stub logs to debug.
  public func sendConfirmationEmail(email : Text, orderRef : Text) {
    Debug.print("Confirmation email for " # email # " order=" # orderRef);
  };

  /// Send shipping notification email — stub logs to debug.
  public func sendShippingEmail(email : Text, orderRef : Text, partner : Text, tracking : Text) {
    Debug.print("Shipping email for " # email # " order=" # orderRef # " partner=" # partner # " tracking=" # tracking);
  };

  /// Send delivery confirmation email — stub logs to debug.
  public func sendDeliveryEmail(email : Text, orderRef : Text) {
    Debug.print("Delivery email for " # email # " order=" # orderRef);
  };

  /// Send rejection email — stub logs to debug.
  public func sendRejectionEmail(email : Text, orderRef : Text, reason : Text) {
    Debug.print("Rejection email for " # email # " order=" # orderRef # " reason=" # reason);
  };

};

// Used in local testing (console SMS)

const sendSMS = async (to, message) => {
  try {
    console.log("📱 SMS NOTIFICATION");
    console.log(`To: ${to}`);
    console.log(`Message: ${message}`);
    console.log("⏰ Time:", new Date().toLocaleString());
    console.log("✅ SMS would be sent in production");
    console.log("---");

    return {
      success: true,
      simulated: true,
      timestamp: new Date(),
      to: to,
      message: message,
    };
  } catch (error) {
    console.error("SMS simulation error:", error);
    return { success: false, error: error.message };
  }
};

module.exports = sendSMS;

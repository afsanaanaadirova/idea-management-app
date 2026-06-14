export type SIMAQRType = {
  onExpire: () => void;
  setStep: (step: "login" | "qr") => void; 
};